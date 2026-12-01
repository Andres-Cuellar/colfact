import heroImage from '@/assets/images/hero-image.jpg'
import vector01 from '@/assets/images/vector-01.webp'
import { Icon } from '@iconify/react'
import Image from 'next/image'
import Link from 'next/link'

const Hero = () => {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-black pt-34 md:pt-40 lg:pt-52">
      <Image src={heroImage} alt="Hero Background" className="absolute inset-0 h-full w-full object-cover object-center" />
      <div className="absolute inset-0 bg-brand-deep/85 mix-blend-multiply"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-brand-deep/30 via-transparent to-navy-950/70"></div>

      <div className="relative z-10 container mx-auto px-4">
        <div className="flex flex-col items-center text-center">
          <div className="mb-4.5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 p-1.5 pe-2 backdrop-blur-md lg:w-70">
            <span className="rounded-full bg-brand-deep px-2 py-px text-base font-medium text-white">API</span>
            <span className="text-sm text-white">Facturación para tu stack</span>
          </div>

          <h1 className="mb-5 text-4xl leading-tight font-medium tracking-tight text-white md:text-5xl lg:mb-7.5 lg:text-[90px]">
            Factura en minutos,&nbsp;
            <br className="hidden lg:block" />
            no en meses
          </h1>

          <p className="mb-6 max-w-sm text-lg leading-normal text-white md:text-xl lg:mb-10">Factura desde tu CRM con una API REST y webhooks, sin complejidad fiscal.</p>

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

          <div className="relative mt-6 flex w-full max-w-5xl items-start justify-center gap-8 md:mt-16 md:gap-5 lg:mt-20 lg:gap-10">
            <div className="absolute inset-s-0 top-8 flex size-35 flex-col justify-between rounded-2xl border border-white/10 bg-[#161616]/90 p-3 text-left shadow-2xl backdrop-blur-md md:inset-s-6 md:p-3.5 lg:inset-s-32 lg:size-40">
              <span className="inline-flex size-9 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
                <Icon icon="tabler:circle-check" className="size-5" />
              </span>
              <div>
                <p className="text-xs font-medium text-white md:text-sm">Factura aceptada</p>
                <p className="mt-0.5 text-[10px] text-white/50 md:text-[11px]">FE-1042 · DIAN</p>
              </div>
              <div className="flex items-center gap-1 text-[9px] whitespace-nowrap text-white/40 md:gap-1.5 md:text-[10px]">
                <span className="rounded bg-white/10 px-1.5 py-0.5">PDF</span>
                <span className="rounded bg-white/10 px-1.5 py-0.5">XML</span>
                <span className="ml-auto text-emerald-300">200 OK</span>
              </div>
            </div>

            <div className="relative -z-20! mt-54 h-144 w-75 overflow-hidden rounded-[28px] border border-white/10 bg-[#101010]/95 shadow-2xl backdrop-blur-xl md:mt-0 lg:w-90">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                <div className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-white/20"></span>
                  <span className="size-2 rounded-full bg-white/20"></span>
                  <span className="size-2 rounded-full bg-white/20"></span>
                </div>
                <span className="font-mono text-[10px] text-white/40">api.conexusit.com</span>
              </div>

              <div className="p-4 font-mono text-[10px] leading-[1.9] text-white/70 md:p-5 md:text-[11px]">
                <p>
                  <span className="text-emerald-300">POST</span> <span className="text-white">/v1/invoices</span>
                </p>
                <p className="mt-1 text-white/35">Authorization: Bearer ••••</p>

                <p className="mt-4 text-white/50">{'{'}</p>
                <p className="ps-3">
                  <span className="text-sky-300">&quot;customer&quot;</span>: {'{'}
                </p>
                <p className="ps-6">
                  <span className="text-sky-300">&quot;document_number&quot;</span>: <span className="text-emerald-300">&quot;900123456&quot;</span>,
                </p>
                <p className="ps-6">
                  <span className="text-sky-300">&quot;name&quot;</span>: <span className="text-emerald-300">&quot;Acme Colombia&quot;</span>
                </p>
                <p className="ps-3">{'}'},</p>
                <p className="ps-3">
                  <span className="text-sky-300">&quot;items&quot;</span>: [
                </p>
                <p className="ps-6">
                  <span className="text-sky-300">&quot;unit_price&quot;</span>: <span className="text-amber-300">265000</span>,
                </p>
                <p className="ps-6">
                  <span className="text-sky-300">&quot;tax_rate&quot;</span>: <span className="text-amber-300">19</span>
                </p>
                <p className="ps-3">]</p>
                <p className="text-white/50">{'}'}</p>

                <div className="mt-4 border-t border-white/10 pt-3">
                  <p className="text-white/35">{'/// respuesta'}</p>
                  <p>
                    <span className="text-sky-300">&quot;status&quot;</span>: <span className="text-emerald-300">&quot;accepted&quot;</span>,
                  </p>
                  <p>
                    <span className="text-sky-300">&quot;total&quot;</span>: <span className="text-amber-300">315350</span>,
                  </p>
                  <p className="truncate">
                    <span className="text-sky-300">&quot;pdf_url&quot;</span>: <span className="text-emerald-300">&quot;.../FE-1042.pdf&quot;</span>
                  </p>
                </div>
              </div>

              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-white/10 bg-white/[0.03] px-4 py-3">
                <span className="font-mono text-[10px] text-white/40">response · 142 ms</span>
                <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-300">200 OK</span>
              </div>
            </div>

            <div className="absolute inset-e-0 top-8 w-50 rounded-2xl border border-white/10 bg-[#161616]/90 p-3.5 text-left shadow-2xl backdrop-blur-md md:bottom-60 md:top-auto lg:inset-e-14 lg:w-60">
              <p className="text-[11px] text-white/50">Facturas hoy</p>
              <p className="mt-0.5 text-xl font-medium text-white">24 emitidas</p>

              <div className="mt-3 space-y-2">
                {[
                  { number: 'FE-1042', status: 'Aceptada', color: 'text-emerald-300 bg-emerald-400/10' },
                  { number: 'FE-1041', status: 'Aceptada', color: 'text-emerald-300 bg-emerald-400/10' },
                  { number: 'FE-1040', status: 'Enviada', color: 'text-sky-300 bg-sky-400/10' },
                ].map((invoice) => (
                  <div key={invoice.number} className="flex items-center justify-between gap-2 text-[10px]">
                    <span className="font-mono text-white/60">{invoice.number}</span>
                    <span className={`rounded-full px-1.5 py-0.5 font-medium ${invoice.color}`}>{invoice.status}</span>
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
