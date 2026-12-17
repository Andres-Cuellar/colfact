import { Icon } from '@iconify/react'
import Image, { StaticImageData } from 'next/image'
import Link from 'next/link'

import icon12 from '@/assets/images/icons/icon-12.svg'
import icon13 from '@/assets/images/icons/icon-13.svg'
import icon16 from '@/assets/images/icons/icon-16.svg'
import icon17 from '@/assets/images/icons/icon-17.svg'
import icon42 from '@/assets/images/icons/icon-42.svg'
import icon43 from '@/assets/images/icons/icon-43.svg'
import icon44 from '@/assets/images/icons/icon-44.svg'
import featureBg1 from '@/assets/images/locations/feature-01.webp'
import featureBg2 from '@/assets/images/locations/feature-02.webp'
import featureBg3 from '@/assets/images/locations/feature-03.webp'

export type ApiRule = {
  bgColorClass: string
  icon: StaticImageData
  label: string
}

export type ProcessStage = {
  time: string
  timeSuffix: string
  timeTextClass?: string
  cardBgClass: string
  isChecked: boolean
  label: string
  rightText: string
  rightTextClass: string
}

const apiRules: ApiRule[] = [
  { bgColorClass: 'bg-primary-1', icon: icon42, label: 'Documento JSON' },
  { bgColorClass: 'bg-primary-6', icon: icon43, label: 'SetDocument' },
  { bgColorClass: 'bg-primary-8', icon: icon44, label: 'GetTransaccion' },
  { bgColorClass: 'bg-primary-2', icon: icon12, label: 'ConsultarResolucionList' },
  { bgColorClass: 'bg-primary-3', icon: icon13, label: 'ExtraerEmision' },
  { bgColorClass: 'bg-primary-4', icon: icon16, label: 'EventosCUFE' },
  { bgColorClass: 'bg-primary-7', icon: icon17, label: 'Swagger Demo' },
]

const processStages: ProcessStage[] = [
  {
    time: '10:30',
    timeSuffix: 'UTC-5',
    cardBgClass: 'bg-primary-2/30 border border-primary-2/20',
    isChecked: true,
    label: 'Validación de datos',
    rightText: 'Registrado',
    rightTextClass: 'text-default-200',
  },
  {
    time: '10:30',
    timeSuffix: 'UTC-5',
    cardBgClass: 'bg-primary-2/30 border border-primary-2/20',
    isChecked: true,
    label: 'Firma del XML',
    rightText: 'XML firmado',
    rightTextClass: 'text-default-200',
  },
  {
    time: '10:30',
    timeSuffix: 'UTC-5',
    timeTextClass: 'text-white',
    cardBgClass: 'bg-default-900 border border-default-700',
    isChecked: false,
    label: 'Envío a DIAN',
    rightText: 'CodResp PROCE',
    rightTextClass: 'text-white',
  },
  {
    time: '10:31',
    timeSuffix: 'UTC-5',
    timeTextClass: 'text-white',
    cardBgClass: 'bg-default-900 border border-default-700',
    isChecked: false,
    label: 'Generación del PDF',
    rightText: 'PDFBase64',
    rightTextClass: 'text-white',
  },
  {
    time: '10:31',
    timeSuffix: 'UTC-5',
    timeTextClass: 'text-white',
    cardBgClass: 'bg-default-900 border border-default-700',
    isChecked: false,
    label: 'Envío de correo',
    rightText: 'Adquirente',
    rightTextClass: 'text-white',
  },
]

const documentTypes = [
  { code: 'FAC', label: 'Factura electrónica' },
  { code: 'NCR', label: 'Nota crédito' },
  { code: 'NDB', label: 'Nota débito' },
  { code: 'NIE', label: 'Nómina electrónica' },
  { code: 'NIA', label: 'Ajuste de nómina' },
  { code: 'DSP', label: 'Documento soporte' },
  { code: 'DSA', label: 'Ajuste doc. soporte' },
  { code: 'POS', label: 'Factura POS' },
  { code: 'SPD', label: 'Servicios públicos' },
  { code: 'TTD', label: 'Transporte pasajeros' },
  { code: 'BCP', label: 'Cobro de peajes' },
  { code: 'JLN', label: 'Juegos localizados' },
]



const docStats = [
  {
    title: 'Recepción de proveedores',
    value: 'RADIAN',
    footer: 'Solo facturas a crédito · eventos 030, 031, 032 y 033',
  },
  {
    title: 'Resoluciones de numeración',
    value: 'API',
    footer: 'ConsultarResolucionList · ConsultarResolucionPrefijo',
  },
]

const Features = () => {
  return (
    <section id="features" className="relative scroll-mt-24 pb-8 md:pb-25 lg:scroll-mt-28 lg:pb-50">
      <div className="container">
        <div className="mb-12.5 grid grid-cols-1 items-center gap-3.5 md:grid-cols-2 lg:gap-8">
          <div>
            <div className="mb-3.5 inline-flex">
              <span className="border-default-200 text-default-800 inline-block rounded-full border bg-white px-5 py-1.5 text-sm font-medium">Web Service Colfact</span>
            </div>
            <h2 className="text-3xl leading-tight font-medium md:text-4xl lg:w-lg lg:text-5xl">Todo tu flujo fiscal en un solo Web Service.</h2>
          </div>
          <div>
            <p className="text-default-600 float-end text-lg leading-normal lg:w-md">
              Emite, consulta y automatiza documentos electrónicos ante la DIAN con SetDocument, consultas de trazabilidad y soporte para factura, notas, nómina, documento soporte y equivalentes POS.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-7.5 lg:grid-cols-2">
          <div className="bg-default-200 overflow-hidden rounded-3xl">
            <div className="px-3.5 py-3.5 md:px-5 md:py-5 lg:px-10 lg:pt-10 lg:pb-12.5">
              <h3 className="text-default-800 mb-2.5 text-xl font-semibold md:text-2xl">Integración en dos pasos</h3>
              <p className="text-default-600 max-w-md text-lg">
                Reporta el documento con SetDocument y consulta su estado con las consultas de trazabilidad. Un CodResp OK en SetDocument confirma recepción, no aceptación de la DIAN.
              </p>
            </div>

            <div className="relative mb-7.5 overflow-hidden px-4 md:px-10">
              <div className="mx-auto w-full max-w-100 overflow-hidden rounded-xl bg-default-900 p-4 font-mono text-[10px] leading-relaxed text-slate-300 shadow-xl md:min-h-75 md:text-[11px]">
                <p className="break-all text-[9px] text-slate-500 md:text-[10px]">POST /corp/demo/api/Service.svc/SetDocument</p>
                <p className="mt-2 text-white/70">{'{'}</p>
                <p className="ps-3">
                  <span className="text-sky-300">&quot;Documento&quot;</span>: {'{'}
                </p>
                <p className="ps-6">
                  <span className="text-sky-300">&quot;SoftwareSeguridad&quot;</span>: {'{'}
                </p>
                <p className="ps-9">
                  <span className="text-sky-300">&quot;TipoDocumento&quot;</span>: <span className="text-emerald-300">&quot;FAC&quot;</span>,
                </p>
                <p className="ps-9">
                  <span className="text-sky-300">&quot;GuidEmpresa&quot;</span>: <span className="text-emerald-300">&quot;&lt;GuidEmpresa&gt;&quot;</span>,
                </p>
                <p className="ps-9">
                  <span className="text-sky-300">&quot;NumeroDocumento&quot;</span>: <span className="text-emerald-300">&quot;SETT0000001&quot;</span>,
                </p>
                <p className="ps-9">
                  <span className="text-sky-300">&quot;CodigoErp&quot;</span>: <span className="text-emerald-300">&quot;1&quot;</span>
                </p>
                <p className="ps-6">{'}'},</p>
                <p className="ps-6">
                  <span className="text-sky-300">&quot;EncabezadoData&quot;</span>: {'{'}
                </p>
                <p className="ps-9">
                  <span className="text-sky-300">&quot;FacFechaHoraFactura&quot;</span>: <span className="text-emerald-300">&quot;2026-11-19 10:30:00&quot;</span>
                </p>
                <p className="ps-6">{'}'}</p>
                <p className="ps-3">{'}'}</p>
                <p className="text-white/70">{'}'}</p>

                <div className="mt-3 border-t border-white/10 pt-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] text-slate-500 md:text-[10px]">Response · SetDocumentResult</span>
                    <span className="rounded-full bg-emerald-400/10 px-2 py-0.5 text-[9px] text-emerald-300">CodResp OK</span>
                  </div>
                  <p>
                    <span className="text-sky-300">&quot;TipoTransaccion&quot;</span>: <span className="text-emerald-300">&quot;RECIB&quot;</span>,
                  </p>
                  <p>
                    <span className="text-sky-300">&quot;NumeroTransaccion&quot;</span>: <span className="text-emerald-300">&quot;SETT0000001&quot;</span>
                  </p>
                  <p className="mt-1 text-slate-500">→ Consulta el estado con GetTransaccion</p>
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
              <h3 className="mb-2.5 text-xl font-semibold text-white md:text-2xl">Trazabilidad de cada etapa</h3>
              <p className="text-lg text-gray-400 lg:w-md">
                Sigue Validación de datos, Firma del XML, Envío a DIAN, Generación del PDF y Envío de correo con GetTransaccion. Mientras CodResp sea PROCE, no reenvíes el documento.
              </p>
            </div>

            <div className="w-full rounded-3xl border border-white/30 bg-transparent text-white backdrop-blur-xl lg:max-w-xl">
              <div className="mb-7.5 flex items-start justify-between border-b border-white/30 p-5">
                <div>
                  <h2 className="text-lg font-medium tracking-normal text-white">Etapas del proceso</h2>
                  <p className="text-default-400 text-sm">Respuesta · Proceso</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="border-default-800 rounded-full border bg-black/60 px-3 py-1 text-sm font-bold">CodResp</span>
                  <span className="text-default-300 text-sm font-medium">PROCE · OK · ERROR</span>
                </div>
              </div>

              <div className="space-y-4 pe-4 pb-5 md:pe-10">
                {processStages.map((stage, idx) => (
                  <div key={idx} className="group flex items-stretch gap-4">
                    <div className="relative flex w-16 flex-col items-end justify-center">
                      <div className={`text-default-300 text-right text-sm leading-none font-bold ${stage.timeTextClass || ''}`}>
                        {stage.time}
                        <br />
                        {stage.timeSuffix}
                      </div>
                    </div>
                    <div className={`grow ${stage.cardBgClass} flex items-center justify-between rounded-xl p-3.5 transition-transform`}>
                      <div className="flex items-center gap-2">
                        {stage.isChecked ? (
                          <>
                            <div>
                              <Icon icon="lucide:circle-check" className="text-primary-2 size-3.5" />
                            </div>
                            <span className="font-mono text-xs font-medium md:text-sm">{stage.label}</span>
                          </>
                        ) : (
                          <span className="ms-2 font-mono text-xs font-medium md:text-sm">{stage.label}</span>
                        )}
                      </div>
                      <span className={`text-xs md:text-sm ${stage.rightTextClass}`}>{stage.rightText}</span>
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
                    <h3 className="mb-2.5 text-xl leading-tight font-semibold text-white md:text-2xl">Para devs, no-code y asistentes de IA</h3>
                    <p className="mb-5 text-base leading-relaxed text-default-400 md:mb-7.5 md:text-lg">
                      Si tu herramienta hace un HTTP Request o entiende un JSON, puede facturar. Consume el Web Service con cURL, C#, Python o PHP, desde n8n, Make o Zapier, o genera la integración con tu asistente de IA.
                    </p>
                    <Link href="/contact" className="group relative inline-flex overflow-hidden rounded-full bg-white px-3.5 py-3 text-sm font-medium text-black transition-all duration-300 hover:scale-95 md:px-8.5 md:py-3 md:text-lg">
                      <span className="relative block overflow-hidden">
                        <span className="block transition-transform duration-300 group-hover:-translate-y-full">Solicitar sandbox</span>
                        <span className="absolute top-full left-0 block transition-transform duration-300 group-hover:-translate-y-full">Solicitar sandbox</span>
                      </span>
                    </Link>
                  </div>
                  <p className="mt-5 text-sm text-default-500 md:mt-14">
                    *Autenticación con GuidEmpresa, GuidOrigen, HashSeguridad y GuidSistemaIntegrado. Las consultas de trazabilidad usan el encabezado GuidSistemaIntegrado.
                  </p>
                </div>

                <div className="relative flex items-end justify-center lg:justify-end">
                  <div className="relative z-30 w-60 rounded-2xl border border-white/10 bg-white p-4 shadow-2xl md:w-97">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-default-900">HTTP Request</span>
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-medium text-emerald-700">SetDocument</span>
                    </div>
                    <div className="mt-3 rounded-lg bg-default-900 p-3 font-mono text-[9px] leading-relaxed text-slate-300 md:text-[10px]">
                      <p>
                        <span className="text-emerald-300">POST</span> /corp/demo/api/Service.svc/SetDocument
                      </p>
                      <p className="mt-1 text-slate-500">Content-Type: application/json</p>
                      <p className="mt-2 text-slate-400">{'{'}</p>
                      <p className="ps-3">
                        <span className="text-sky-300">&quot;Documento&quot;</span>: {'{'}
                      </p>
                      <p className="ps-6">
                        <span className="text-sky-300">&quot;SoftwareSeguridad&quot;</span>: {'{'}
                      </p>
                      <p className="ps-9">
                        <span className="text-sky-300">&quot;TipoDocumento&quot;</span>: <span className="text-emerald-300">&quot;FAC&quot;</span>,
                      </p>
                      <p className="ps-9">
                        <span className="text-sky-300">&quot;NumeroDocumento&quot;</span>: <span className="text-emerald-300">&quot;SETT0000001&quot;</span>
                      </p>
                      <p className="ps-6">{'}'}</p>
                      <p className="ps-3">{'}'}</p>
                      <p className="text-slate-400">{'}'}</p>
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[9px] text-default-400">
                      <span className="rounded bg-default-100 px-1.5 py-0.5">C#</span>
                      <span className="rounded bg-default-100 px-1.5 py-0.5">Python</span>
                      <span className="rounded bg-default-100 px-1.5 py-0.5">PHP</span>
                      <span className="rounded bg-default-100 px-1.5 py-0.5">cURL</span>
                      <span className="rounded bg-default-100 px-1.5 py-0.5">n8n</span>
                      <span className="rounded bg-default-100 px-1.5 py-0.5">Make</span>
                      <span className="rounded bg-default-100 px-1.5 py-0.5">Zapier</span>
                      <span className="ml-auto font-mono text-emerald-600">Swagger Demo</span>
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
                <h3 className="mb-2.5 text-xl leading-tight font-semibold text-white md:text-2xl">Todos los documentos electrónicos</h3>
                <p className="text-base leading-relaxed text-default-300 md:w-sm md:text-lg">
                  Emite factura electrónica de venta, nota crédito, nota débito, nómina electrónica, documento soporte y documentos equivalentes POS, peajes, transporte, cine o espectáculos.
                </p>
              </div>

              <div className="mx-auto max-w-5xl rounded-3xl bg-brand-deep/90 p-5 backdrop-blur-xl md:p-7.5">
                <h4 className="text-center text-base font-semibold text-white md:text-lg">Tipos de documento soportados</h4>

                <div className="mt-5 grid grid-cols-1 gap-2 text-left sm:grid-cols-2">
                  {documentTypes.map((doc) => (
                    <div key={doc.code} className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-2.5 py-2">
                      <span className="rounded bg-brand-cyan/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-brand-cyan">{doc.code}</span>
                      <span className="truncate text-xs text-white/80 md:text-sm">{doc.label}</span>
                    </div>
                  ))}
                </div>

              </div>

            </div>
          </div>

          <div className="bg-default-900 relative flex flex-col overflow-hidden rounded-3xl p-5 lg:p-10">
            <div className="bg-primary/10 absolute top-1/2 left-1/2 size-125 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"></div>
            <div className="relative z-10 flex h-full flex-col">
              <div className="max-w-xl">
                <h3 className="mb-2.5 text-xl leading-tight font-semibold text-white md:text-2xl">Ambiente Demo</h3>
                <p className="text-default-300 text-base leading-relaxed md:text-lg">
                  Prueba con las mismas reglas de validación de la DIAN sin validez fiscal. Solicita las credenciales con el formulario de sandbox o registra el emisor por API con RegistroEmisor.
                </p>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:mt-6">
                {docStats.map((stat, idx) => (
                  <div key={idx} className="rounded-2xl border border-white/10 bg-brand-deep/50 p-4 backdrop-blur-xl">
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm leading-snug font-medium text-white md:text-base">{stat.title}</p>
                      <span className="shrink-0 rounded-full bg-brand-cyan/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-brand-cyan md:text-xs">{stat.value}</span>
                    </div>
                    <p className="text-default-400 mt-2.5 text-xs leading-relaxed md:text-sm">{stat.footer}</p>
                  </div>
                ))}
              </div>

              <div className="relative mt-5 flex justify-center md:mt-6">
                <div className="w-full max-w-md rotate-0 rounded-2xl border border-white/10 bg-brand-deep/60 p-5 font-mono text-[11px] leading-relaxed text-slate-300 backdrop-blur-xl md:text-xs">
                  <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3">
                    <span className="truncate text-slate-500">micro.conexusit.com/.../Service.svc</span>
                    <span className="inline-flex shrink-0 items-center gap-1.5 text-emerald-300">
                      <span className="size-1.5 rounded-full bg-emerald-400"></span>
                      demo
                    </span>
                  </div>
                  <p className="mt-3 text-slate-500">$ curl -X POST .../SetDocument</p>
                  <p className="mt-2">{'{'}</p>
                  <p className="ps-3">
                    <span className="text-sky-300">&quot;SetDocumentResult&quot;</span>: {'{'}
                  </p>
                  <p className="ps-6">
                    <span className="text-sky-300">&quot;CodResp&quot;</span>: <span className="text-emerald-300">&quot;OK&quot;</span>,
                  </p>
                  <p className="ps-6">
                    <span className="text-sky-300">&quot;TipoTransaccion&quot;</span>: <span className="text-emerald-300">&quot;RECIB&quot;</span>
                  </p>
                  <p className="ps-3">{'}'}</p>
                  <p>{'}'}</p>
                  <div className="mt-3 flex items-center justify-between gap-2 border-t border-white/10 pt-3 text-[10px]">
                    <span className="text-slate-500">Sin validez fiscal</span>
                    <span className="text-emerald-300">6:00 a.m. – 10:00 p.m.</span>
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
