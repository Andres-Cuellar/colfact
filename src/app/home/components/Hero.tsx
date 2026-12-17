import heroImage from '@/assets/images/hero-image.jpg'
import vector01 from '@/assets/images/vector-01.webp'
import { Icon } from '@iconify/react'
import Image from 'next/image'
import Link from 'next/link'

const Hero = () => {
  return (
    <section className="relative flex min-h-screen flex-col items-center overflow-hidden bg-black pt-26 pb-24 md:pt-32 md:pb-32 lg:pt-40">
      <Image src={heroImage} alt="" preload className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center" />
      <div className="absolute inset-0 bg-brand-deep/85 mix-blend-multiply"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-brand-deep/30 via-transparent to-navy-950/70"></div>

      <div className="relative z-10 container mx-auto my-auto px-4">
        <div className="flex flex-col items-center text-center">
          <div className="mb-4.5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 p-1.5 pe-2 backdrop-blur-md lg:w-76">
            <span className="rounded-full bg-brand-deep px-2 py-px text-base font-medium text-white">API</span>
            <span className="text-sm text-white">Facturación electrónica DIAN</span>
          </div>

          <h1 className="mb-5 text-4xl leading-tight font-medium tracking-tight text-white md:text-5xl lg:mb-7.5 lg:text-[90px]">
            Factura en minutos,&nbsp;
            <br className="hidden lg:block" />
            no en meses
          </h1>

          <p className="mb-6 max-w-xl text-lg leading-normal text-white md:text-xl lg:mb-10">
            Web Service de facturación electrónica: reporta documentos con SetDocument y consulta su estado ante la DIAN desde tu ERP, POS o backend.
          </p>

          <div className="flex items-center justify-center gap-2 md:gap-5">
            <Link href="/contact" className="group relative overflow-hidden rounded-full bg-white px-3.5 py-3 text-sm font-medium text-black transition-all duration-300 hover:scale-95 md:px-8.5 md:py-4 md:text-lg">
              <span className="relative block overflow-hidden">
                <span className="block transition-transform duration-300 group-hover:-translate-y-full">Solicitar sandbox</span>
                <span className="absolute top-full left-0 block transition-transform duration-300 group-hover:-translate-y-full">Solicitar sandbox</span>
              </span>
            </Link>

            <a
              href="https://www.conexusit.com/facturacion-electronica-precios/"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden rounded-full border border-white/20 bg-white/5 px-3.5 py-3 text-sm text-white backdrop-blur-md transition-all duration-300 hover:scale-95 hover:bg-white/10 md:px-8.5 md:py-4 md:text-lg"
            >
              <div className="relative flex items-center gap-3 overflow-hidden">
                <div className="flex items-center gap-3 transition-transform duration-300 group-hover:-translate-y-full">
                  <Icon icon="tabler:arrow-up-right" className="size-4 text-white md:size-6" />
                  <span className="font-medium">Ver planes</span>
                </div>

                <div className="absolute top-full left-0 flex items-center gap-3 transition-transform duration-300 group-hover:-translate-y-full">
                  <Icon icon="tabler:arrow-up-right" className="size-4 text-white md:size-6" />
                  <span className="font-medium">Ver planes</span>
                </div>
              </div>
            </a>
          </div>

          <p className="mt-5 max-w-2xl text-xs leading-relaxed text-white/60 md:text-sm">
            Conéctalo con un HTTP Request desde <span className="font-medium text-white/90">n8n</span>, <span className="font-medium text-white/90">Make</span> o{' '}
            <span className="font-medium text-white/90">Zapier</span>, o pídele la integración a <span className="font-medium text-white/90">Claude</span> o{' '}
            <span className="font-medium text-white/90">Codex</span> con nuestra documentación.
          </p>

          <div className="relative mt-6 flex w-full max-w-5xl items-start justify-center gap-8 md:mt-16 md:gap-5 lg:mt-20 lg:gap-10">
            <div className="absolute inset-s-0 top-8 flex size-35 flex-col justify-between rounded-2xl border border-white/10 bg-[#161616]/90 p-3 text-left shadow-2xl backdrop-blur-md md:inset-s-6 md:p-3.5 lg:inset-s-32 lg:size-40">
              <span className="inline-flex size-9 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
                <Icon icon="tabler:circle-check" className="size-5" />
              </span>
              <div>
                <p className="text-xs font-medium text-white md:text-sm">Documento recibido</p>
                <p className="mt-0.5 text-[10px] text-white/50 md:text-[11px]">SETT0000001 · SetDocument</p>
              </div>
              <div className="flex items-center gap-1 text-[9px] whitespace-nowrap text-white/40 md:gap-1.5 md:text-[10px]">
                <span className="rounded bg-white/10 px-1.5 py-0.5">JSON</span>
                <span className="rounded bg-white/10 px-1.5 py-0.5">RECIB</span>
                <span className="ml-auto text-emerald-300">OK</span>
              </div>
            </div>

            <div className="relative -z-20! mt-54 h-144 w-82 overflow-hidden rounded-[28px] border border-white/10 bg-[#101010]/95 text-left shadow-2xl backdrop-blur-xl sm:w-100 md:mt-0 md:w-110 lg:w-120">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                <div className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-white/20"></span>
                  <span className="size-2 rounded-full bg-white/20"></span>
                  <span className="size-2 rounded-full bg-white/20"></span>
                </div>
                <span className="flex items-center gap-2 font-mono text-[10px] text-white/40">
                  POST /SetDocument
                  <span className="rounded-full bg-emerald-400/10 px-2 py-0.5 font-medium text-emerald-300">CodResp OK</span>
                </span>
              </div>

              <div className="p-4 font-mono text-[10.5px] leading-[1.7] text-white/70 md:p-5 md:text-[11px]">
                <p className="break-all text-white/35">micro.conexusit.com/corp/demo/api/Service.svc</p>
                <p className="mt-1">
                  <span className="text-emerald-300">POST</span> <span className="text-white">/SetDocument</span>
                </p>
                <p className="mt-1 text-white/35">Content-Type: application/json</p>

                <p className="mt-4 text-white/50">{'{'}</p>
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
                  <span className="text-sky-300">&quot;GuidOrigen&quot;</span>: <span className="text-emerald-300">&quot;&lt;GuidOrigen&gt;&quot;</span>,
                </p>
                <p className="ps-9">
                  <span className="text-sky-300">&quot;GuidSistemaIntegrado&quot;</span>: <span className="text-emerald-300">&quot;&lt;GUID&gt;&quot;</span>,
                </p>
                <p className="ps-9">
                  <span className="text-sky-300">&quot;HashSeguridad&quot;</span>: <span className="text-emerald-300">&quot;&lt;Hash&gt;&quot;</span>,
                </p>
                <p className="ps-9">
                  <span className="text-sky-300">&quot;NumeroDocumento&quot;</span>: <span className="text-emerald-300">&quot;SETT0000001&quot;</span>,
                </p>
                <p className="ps-9">
                  <span className="text-sky-300">&quot;CodigoErp&quot;</span>: <span className="text-emerald-300">&quot;1&quot;</span>
                </p>
                <p className="ps-6">{'}'},</p>
                <p className="ps-6">
                  <span className="text-sky-300">&quot;EmisorData&quot;</span>: {'{'}
                </p>
                <p className="ps-9">
                  <span className="text-sky-300">&quot;EmiIdentificacion&quot;</span>: <span className="text-emerald-300">&quot;900123456&quot;</span>,
                </p>
                <p className="ps-9">
                  <span className="text-sky-300">&quot;EmiDVIdentificacion&quot;</span>: <span className="text-emerald-300">&quot;7&quot;</span>
                </p>
                <p className="ps-6">{'}'},</p>
                <p className="ps-6">
                  <span className="text-sky-300">&quot;EncabezadoData&quot;</span>: {'{'}
                </p>
                <p className="ps-9">
                  <span className="text-sky-300">&quot;FacFechaHoraFactura&quot;</span>: <span className="text-emerald-300">&quot;2026-11-19 10:30:00&quot;</span>
                </p>
                <p className="ps-6">{'}'},</p>
                <p className="ps-6">
                  <span className="text-sky-300">&quot;InfoMonetarioData&quot;</span>: {'{'}
                </p>
                <p className="ps-9">
                  <span className="text-sky-300">&quot;FacCodMoneda&quot;</span>: <span className="text-emerald-300">&quot;COP&quot;</span>,
                </p>
                <p className="ps-9">
                  <span className="text-sky-300">&quot;FacTotalFactura&quot;</span>: <span className="text-amber-300">&quot;11900.00&quot;</span>
                </p>
                <p className="ps-6">{'}'}</p>
                <p className="ps-3">{'}'}</p>
                <p className="text-white/50">{'}'}</p>
              </div>
            </div>

            <div className="absolute inset-e-0 top-8 w-50 rounded-2xl border border-white/10 bg-[#161616]/90 p-3.5 text-left shadow-2xl backdrop-blur-md md:bottom-60 md:top-auto lg:inset-e-14 lg:w-60">
              <p className="text-[11px] text-white/50">Consulta de trazabilidad</p>
              <p className="mt-0.5 text-sm font-medium text-white">Estado en la DIAN</p>

              <div className="mt-3 space-y-2">
                {[
                  { code: 'PROCE', status: 'En proceso', color: 'text-amber-300 bg-amber-400/10' },
                  { code: 'OK', status: 'Aceptado', color: 'text-emerald-300 bg-emerald-400/10' },
                  { code: 'ERROR', status: 'Revisar Detalles', color: 'text-rose-300 bg-rose-400/10' },
                ].map((item) => (
                  <div key={item.code} className="flex items-center justify-between gap-2 text-[10px]">
                    <span className="font-mono text-white/60">{item.code}</span>
                    <span className={`rounded-full px-1.5 py-0.5 font-medium ${item.color}`}>{item.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-body-bg absolute bottom-0 z-20 h-18 w-full md:h-40"></div>
      <Image src={vector01} alt="" className="absolute top-auto -bottom-7.5 z-20 h-70 w-full md:h-100 lg:h-110" />
    </section>
  )
}

export default Hero
