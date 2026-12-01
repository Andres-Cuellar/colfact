import { Icon } from '@iconify/react'
import Image, { StaticImageData } from 'next/image'
import Link from 'next/link'
import { ReactNode } from 'react'

import icon12 from '@/assets/images/icons/icon-12.svg'
import icon13 from '@/assets/images/icons/icon-13.svg'
import icon16 from '@/assets/images/icons/icon-16.svg'
import icon17 from '@/assets/images/icons/icon-17.svg'
import icon42 from '@/assets/images/icons/icon-42.svg'
import icon43 from '@/assets/images/icons/icon-43.svg'
import icon44 from '@/assets/images/icons/icon-44.svg'
import icon46 from '@/assets/images/icons/icon-46.svg'
import icon47 from '@/assets/images/icons/icon-47.svg'
import icon48 from '@/assets/images/icons/icon-48.svg'
import featureBg1 from '@/assets/images/locations/feature-01.webp'
import featureBg2 from '@/assets/images/locations/feature-02.webp'
import featureBg3 from '@/assets/images/locations/feature-03.webp'

export type ApiRule = {
  bgColorClass: string
  icon: StaticImageData
  label: string
}

export type WebhookEvent = {
  time: string
  timeSuffix: string
  timeTextClass?: string
  cardBgClass: string
  isChecked: boolean
  label: string
  rightText: string
  rightTextClass: string
}

export type AgencyMetric = {
  icon: StaticImageData
  alt: string
  imgClass: string
  value: string
  percentClass: string
  label: string
}

export type AgencyStat = {
  title: ReactNode
  value: string
  footer: string
}

const apiRules: ApiRule[] = [
  { bgColorClass: 'bg-primary-1', icon: icon42, label: 'JSON predecible' },
  { bgColorClass: 'bg-primary-6', icon: icon43, label: 'Idempotencia' },
  { bgColorClass: 'bg-primary-8', icon: icon44, label: 'Errores descriptivos' },
  { bgColorClass: 'bg-primary-2', icon: icon12, label: 'Paginación por cursor' },
  { bgColorClass: 'bg-primary-3', icon: icon13, label: 'Versionado' },
  { bgColorClass: 'bg-primary-4', icon: icon16, label: 'OpenAPI' },
  { bgColorClass: 'bg-primary-7', icon: icon17, label: 'Rate limits claros' },
]

const webhookEvents: WebhookEvent[] = [
  {
    time: '15:04',
    timeSuffix: 'UTC',
    cardBgClass: 'bg-primary-2/30 border border-primary-2/20',
    isChecked: true,
    label: 'invoice.accepted',
    rightText: 'FE-1042',
    rightTextClass: 'text-default-200',
  },
  {
    time: '15:03',
    timeSuffix: 'UTC',
    cardBgClass: 'bg-primary-2/30 border border-primary-2/20',
    isChecked: true,
    label: 'invoice.issued',
    rightText: 'FE-1043',
    rightTextClass: 'text-default-200',
  },
  {
    time: '14:58',
    timeSuffix: 'UTC',
    timeTextClass: 'text-white',
    cardBgClass: 'bg-default-900 border border-default-700',
    isChecked: false,
    label: 'invoice.rejected',
    rightText: 'NIT inválido',
    rightTextClass: 'text-white',
  },
  {
    time: '14:51',
    timeSuffix: 'UTC',
    timeTextClass: 'text-white',
    cardBgClass: 'bg-default-900 border border-default-700',
    isChecked: false,
    label: 'webhook.delivered',
    rightText: '200 OK',
    rightTextClass: 'text-white',
  },
]

const agencyMetrics: AgencyMetric[] = [
  {
    icon: icon46,
    alt: 'Emitidas',
    imgClass: 'size-20',
    value: '86',
    percentClass: 'text-lg',
    label: 'Emitidas',
  },
  {
    icon: icon47,
    alt: 'Aceptadas',
    imgClass: 'md:size-30 size-20',
    value: '100',
    percentClass: 'text-xl',
    label: 'Aceptadas',
  },
  {
    icon: icon48,
    alt: 'Rechazadas',
    imgClass: 'size-20',
    value: '4',
    percentClass: 'text-lg',
    label: 'Rechazadas',
  },
]

const agencyStats: AgencyStat[] = [
  {
    title: (
      <>
        Clientes
        <br />
        activos
      </>
    ),
    value: '12',
    footer: '3 nuevos este mes',
  },
  {
    title: 'facturas por día',
    value: '48',
    footer: 'Pico: 120 en una hora',
  },
]

const Features = () => {
  return (
    <section id="features" className="relative scroll-mt-24 pb-8 md:pb-25 lg:scroll-mt-28 lg:pb-50">
      <div className="container">
        <div className="mb-12.5 grid grid-cols-1 items-center gap-3.5 md:grid-cols-2 lg:gap-8">
          <div>
            <div className="mb-3.5 inline-flex">
              <span className="border-default-200 text-default-800 inline-block rounded-full border bg-white px-5 py-1.5 text-sm font-medium">Facturación con estructura</span>
            </div>
            <h2 className="text-3xl leading-tight font-medium md:text-4xl lg:w-lg lg:text-5xl">Todo tu flujo fiscal en una sola API.</h2>
          </div>
          <div>
            <p className="text-default-600 float-end text-lg leading-normal lg:w-md">Emite, consulta y automatiza documentos fiscales con endpoints claros, webhooks en tiempo real y un sandbox que nunca toca producción.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-7.5 lg:grid-cols-2">
          <div className="bg-default-200 overflow-hidden rounded-3xl">
            <div className="px-3.5 py-3.5 md:px-5 md:py-5 lg:px-10 lg:pt-10 lg:pb-12.5">
              <h3 className="text-default-800 mb-2.5 text-xl font-semibold md:text-2xl">API REST predecible</h3>
              <p className="text-default-600 max-w-md text-lg">Endpoints consistentes, respuestas JSON limpias y errores que dicen exactamente qué corregir.</p>
            </div>

            <div className="relative mb-7.5 overflow-hidden px-4 md:px-10">
              <div className="mx-auto w-full max-w-100 overflow-hidden rounded-xl bg-default-900 p-4 font-mono text-[10px] leading-relaxed text-slate-300 shadow-xl md:min-h-75 md:text-[11px]">
                <p className="text-[9px] text-slate-500 md:text-[10px]">POST /v1/invoices</p>
                <p className="mt-2 text-white/70">{'{'}</p>
                <p className="ps-3">
                  <span className="text-sky-300">&quot;customer&quot;</span>: {'{'} <span className="text-sky-300">&quot;document_number&quot;</span>: <span className="text-emerald-300">&quot;900123456&quot;</span> {'}'},
                </p>
                <p className="ps-3">
                  <span className="text-sky-300">&quot;items&quot;</span>: [ {'{'} <span className="text-sky-300">&quot;unit_price&quot;</span>: <span className="text-amber-300">265000</span>, <span className="text-sky-300">&quot;tax_rate&quot;</span>: <span className="text-amber-300">19</span> {'}'} ],
                </p>
                <p className="ps-3">
                  <span className="text-sky-300">&quot;external_id&quot;</span>: <span className="text-emerald-300">&quot;deal_4821&quot;</span>
                </p>
                <p className="text-white/70">{'}'}</p>

                <div className="mt-3 border-t border-white/10 pt-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] text-slate-500 md:text-[10px]">Response 200</span>
                    <span className="rounded-full bg-emerald-400/10 px-2 py-0.5 text-[9px] text-emerald-300">OK</span>
                  </div>
                  <p>
                    <span className="text-sky-300">&quot;status&quot;</span>: <span className="text-emerald-300">&quot;accepted&quot;</span>,
                  </p>
                  <p>
                    <span className="text-sky-300">&quot;pdf_url&quot;</span>: <span className="text-emerald-300">&quot;.../FE-1042.pdf&quot;</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden">
              <div className="animate-marquee flex w-max gap-5 pb-5 lg:pb-20">
                {apiRules.map((rule, idx) => (
                  <div key={idx} className="flex items-center gap-3 rounded-full bg-white py-2.5 ps-2.5 pe-5 backdrop-blur-sm">
                    <div className={`flex size-8 items-center justify-center rounded-full ${rule.bgColorClass}`}>
                      <Image src={rule.icon} alt="" className="size-3.25" />
                    </div>
                    <span className="text-default-800 text-sm font-medium whitespace-nowrap">{rule.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-y-5 rounded-3xl p-3.5 md:p-5 lg:gap-y-12.5 lg:p-10" style={{ backgroundImage: `url(${featureBg1.src})` }}>
            <div>
              <h3 className="mb-2.5 text-xl font-semibold text-white md:text-2xl">Webhooks en tiempo real</h3>
              <p className="text-lg text-gray-400 lg:w-md">Recibe el evento en el momento exacto en que la DIAN acepta o rechaza un documento.</p>
            </div>

            <div className="w-full rounded-3xl border border-white/30 bg-transparent text-white backdrop-blur-xl lg:max-w-xl">
              <div className="mb-7.5 flex items-start justify-between border-b border-white/30 p-5">
                <div>
                  <h2 className="text-lg font-medium tracking-normal text-white">Eventos recientes</h2>
                  <p className="text-default-400 text-sm">Hoy · 30 Nov</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="border-default-800 rounded-full border bg-black/60 px-3 py-1 text-sm font-bold">100%</span>
                  <span className="text-default-300 text-sm font-medium">entregados</span>
                </div>
              </div>

              <div className="space-y-4 pe-4 pb-5 md:pe-10">
                {webhookEvents.map((event, idx) => (
                  <div key={idx} className="group flex items-stretch gap-4">
                    <div className="relative flex w-16 flex-col items-end justify-center">
                      <div className={`text-default-300 text-right text-sm leading-none font-bold ${event.timeTextClass || ''}`}>
                        {event.time}
                        <br />
                        {event.timeSuffix}
                      </div>
                    </div>
                    <div className={`grow ${event.cardBgClass} flex items-center justify-between rounded-xl p-3.5 transition-transform`}>
                      <div className="flex items-center gap-2">
                        {event.isChecked ? (
                          <>
                            <div>
                              <Icon icon="lucide:circle-check" className="text-primary-2 size-3.5" />
                            </div>
                            <span className="font-mono text-xs font-medium md:text-sm">{event.label}</span>
                          </>
                        ) : (
                          <span className="ms-2 font-mono text-xs font-medium md:text-sm">{event.label}</span>
                        )}
                      </div>
                      <span className={`text-xs md:text-sm ${event.rightTextClass}`}>{event.rightText}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="relative overflow-hidden rounded-2xl bg-black p-3.5 md:p-5 lg:p-10" style={{ backgroundImage: `url(${featureBg2.src})` }}>
              <div className="absolute inset-0 bg-brand-deep/50"></div>
              <div className="relative z-10 grid grid-cols-1 items-center gap-6 md:grid-cols-2 md:gap-10">
                <div className="flex h-full flex-col justify-between">
                  <div className="lg:max-w-md">
                    <h3 className="mb-2.5 text-xl leading-tight font-semibold text-white md:text-2xl">Integraciones sin código</h3>
                    <p className="mb-5 text-base leading-relaxed text-default-400 md:mb-7.5 md:text-lg">Conecta el disparador desde tu CRM con webhooks o nodos HTTP en n8n y Make. Sin escribir backend.</p>
                    <Link href="/contact" className="group relative inline-flex overflow-hidden rounded-full bg-white px-3.5 py-3 text-sm font-medium text-black transition-all duration-300 hover:scale-95 md:px-8.5 md:py-3 md:text-lg">
                      <span className="relative block overflow-hidden">
                        <span className="block transition-transform duration-300 group-hover:-translate-y-full">Solicitar sandbox</span>
                        <span className="absolute top-full left-0 block transition-transform duration-300 group-hover:-translate-y-full">Solicitar sandbox</span>
                      </span>
                    </Link>
                  </div>
                  <p className="mt-5 text-sm text-default-500 md:mt-14">*También disponible con llaves de API para tu propio backend.</p>
                </div>

                <div className="relative flex items-end justify-center lg:justify-end">
                  <div className="relative z-30 w-60 rounded-2xl border border-white/10 bg-white p-4 shadow-2xl md:w-97">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-default-900">HTTP Request</span>
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-medium text-emerald-700">200 OK</span>
                    </div>
                    <div className="mt-3 rounded-lg bg-default-900 p-3 font-mono text-[9px] leading-relaxed text-slate-300 md:text-[10px]">
                      <p>
                        <span className="text-emerald-300">POST</span> api.conexusit.com/v1/invoices
                      </p>
                      <p className="mt-1 text-slate-500">Authorization: Bearer ••••</p>
                      <p className="mt-2 text-slate-400">{'{'}</p>
                      <p className="ps-3">
                        <span className="text-sky-300">&quot;external_id&quot;</span>: <span className="text-emerald-300">&quot;deal_4821&quot;</span>
                      </p>
                      <p className="text-slate-400">{'}'}</p>
                    </div>
                    <div className="mt-3 flex items-center gap-1.5 text-[9px] text-default-400">
                      <span className="rounded bg-default-100 px-1.5 py-0.5">n8n</span>
                      <span className="rounded bg-default-100 px-1.5 py-0.5">Make</span>
                      <span className="rounded bg-default-100 px-1.5 py-0.5">Zapier</span>
                      <span className="ml-auto font-mono text-emerald-600">142 ms</span>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-black/40"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl p-3.5 md:p-5 lg:p-10" style={{ backgroundImage: `url(${featureBg3.src})` }}>
            <div className="absolute inset-0 bg-gradient-to-b from-brand-deep/30 via-brand-deep/60 to-brand-deep/90"></div>
            <div className="relative z-10">
              <div className="mb-6 max-w-2xl md:mb-12.5">
                <h3 className="mb-2.5 text-xl leading-tight font-semibold text-white md:text-2xl">Panel para agencias</h3>
                <p className="text-base leading-relaxed text-default-300 md:w-sm md:text-lg">Una vista clara de tu operación que muestra qué mejoró y qué necesita ajustarse.</p>
              </div>

              <div className="mx-auto max-w-5xl rounded-3xl bg-brand-deep/90 p-7.5 backdrop-blur-xl">
                <h4 className="text-center text-base font-semibold text-white md:text-lg">Tu operación en un vistazo</h4>

                <div className="mt-7.5 grid grid-cols-2 gap-7.5 text-center md:grid-cols-3">
                  {agencyMetrics.map((metric, idx) => (
                    <div key={idx} className="flex flex-col items-center">
                      <div className="relative flex items-center justify-center">
                        <Image src={metric.icon} alt={metric.alt} className={metric.imgClass} />
                        <div className="absolute flex items-center text-white">
                          <span className="text-xl font-medium">{metric.value}</span>
                          <span className={`mb-1 ${metric.percentClass} font-medium`}>%</span>
                        </div>
                      </div>
                      <p className="text-default-300 mt-3.5 text-base md:text-lg">{metric.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-7.5 grid grid-cols-2 gap-2 md:gap-7.5">
                {agencyStats.map((stat, idx) => (
                  <div key={idx} className="rounded-2xl border border-white/10 bg-brand-deep/50 p-5 backdrop-blur-xl">
                    <div className="items-start gap-6 md:flex md:justify-between">
                      <div>
                        <p className="text-lg leading-snug text-white">{stat.title}</p>
                      </div>
                      <h3 className="text-2xl font-semibold text-white md:text-3xl lg:text-4xl">{stat.value}</h3>
                    </div>
                    <p className="text-default-400 mt-4 text-lg md:mt-7.5">{stat.footer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-default-900 relative overflow-hidden rounded-3xl p-5 lg:p-10">
            <div className="bg-primary/10 absolute top-1/2 left-1/2 size-125 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"></div>
            <div className="relative z-10">
              <div className="max-w-xl">
                <h3 className="mb-2.5 text-xl leading-tight font-semibold text-white md:text-2xl">Sandbox aislado</h3>
                <p className="text-default-300 w-sm text-lg leading-relaxed">Prueba todos los escenarios fiscales sin emitir documentos reales. Credenciales separadas de producción.</p>
              </div>

              <div className="relative mt-6 flex justify-center lg:mt-14">
                <div className="w-full max-w-md rotate-0 rounded-2xl border border-white/10 bg-brand-deep/60 p-5 font-mono text-[11px] leading-relaxed text-slate-300 backdrop-blur-xl md:text-xs">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <span className="text-slate-500">sandbox.conexusit.com</span>
                    <span className="inline-flex items-center gap-1.5 text-emerald-300">
                      <span className="size-1.5 rounded-full bg-emerald-400"></span>
                      aislado
                    </span>
                  </div>
                  <p className="mt-3 text-slate-500">$ curl -X POST .../v1/invoices</p>
                  <p className="mt-2">{'{'}</p>
                  <p className="ps-3">
                    <span className="text-sky-300">&quot;status&quot;</span>: <span className="text-emerald-300">&quot;accepted&quot;</span>,
                  </p>
                  <p className="ps-3">
                    <span className="text-sky-300">&quot;environment&quot;</span>: <span className="text-emerald-300">&quot;sandbox&quot;</span>
                  </p>
                  <p>{'}'}</p>
                  <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3 text-[10px]">
                    <span className="text-slate-500">Sin efecto fiscal</span>
                    <span className="text-emerald-300">0 facturas reales</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Features
