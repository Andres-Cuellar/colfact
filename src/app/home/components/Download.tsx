import { DOCS_URL } from '@/config/constants'
import { Icon } from '@iconify/react'
import Image from 'next/image'
import Link from 'next/link'

import cloud01 from '@/assets/images/locations/cloud-01.webp'
import cloud04 from '@/assets/images/locations/cloud-04.webp'

const sandboxIncludes = [
  'Swagger del ambiente Demo',
  'Colección oficial de Postman (20 ejemplos)',
  'Guía de primeros pasos y casos de prueba',
  'Registro de emisor por API con RegistroEmisor',
]

const Download = () => {
  return (
    <section className="relative overflow-hidden pt-20 pb-8 lg:pt-30">
      <div className="relative z-10 container">
        <div className="grid grid-cols-1 items-center gap-7.5 md:grid-cols-3 md:gap-0">
          <div className="order-1 flex flex-col items-center text-center md:me-10 md:text-left lg:items-start">
            <h3 className="text-default-900 text-2xl font-medium tracking-tight lg:text-4xl">Empieza a probar en el ambiente Demo</h3>

            <p className="text-default-600 mt-2.5 text-lg lg:mt-5">Solicita tus credenciales Demo, prueba los cuatro casos de validación y revisa el Swagger antes de pasar a producción. Los documentos no tienen validez fiscal.</p>

            <div className="relative z-40 mt-3.5 flex flex-col gap-4 lg:mt-8">
              <Link href="/contact" className="group relative inline-flex overflow-hidden rounded-full bg-brand-deep px-3.5 text-white shadow-xl transition-all duration-300 hover:scale-95 lg:px-8.5">
                <span className="relative flex flex-col items-center transition-transform duration-300 group-hover:-translate-y-full">
                  <span className="flex h-14 items-center gap-3">
                    <Icon icon="tabler:rocket" className="size-5" />
                    <span className="text-sm lg:text-base">Solicitar sandbox</span>
                  </span>
                  <span className="absolute top-full flex h-14 items-center gap-3">
                    <Icon icon="tabler:rocket" className="size-5" />
                    <span className="text-sm lg:text-base">Solicitar sandbox</span>
                  </span>
                </span>
              </Link>

              <a
                href={DOCS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-default-200 relative inline-flex overflow-hidden rounded-full px-3.5 text-black transition-all duration-300 hover:scale-95 lg:px-8.5"
              >
                <span className="relative flex flex-col items-center transition-transform duration-300 group-hover:-translate-y-full">
                  <span className="flex h-14 items-center gap-2.5">
                    <Icon icon="tabler:book-2" className="size-5" />
                    <span className="text-sm lg:text-base">Ver documentación</span>
                  </span>
                  <span className="absolute top-full flex h-14 items-center gap-2.5">
                    <Icon icon="tabler:book-2" className="size-5" />
                    <span className="text-sm lg:text-base">Ver documentación</span>
                  </span>
                </span>
              </a>
            </div>
          </div>

          <div className="order-3 flex justify-center md:order-2">
            <div className="relative z-10 flex w-full max-w-65 flex-col overflow-hidden rounded-[2rem] border-[6px] border-black bg-white text-left shadow-2xl md:h-80 md:max-w-56 lg:h-140 lg:max-w-75">
              <div className="flex items-center justify-between px-3 py-2 md:px-4">
                <span className="text-[8px] font-semibold text-default-900 md:text-[10px]">9:41</span>
                <span className="inline-flex items-center gap-1 text-[7px] text-emerald-600 md:text-[9px]">
                  <span className="size-1 rounded-full bg-emerald-500"></span>
                  demo
                </span>
              </div>

              <div className="flex-1 px-3 md:px-4">
                <p className="text-[7px] font-medium tracking-wider text-default-400 uppercase md:text-[9px]">Colfact API</p>
                <p className="text-sm font-semibold text-default-900 md:text-lg">Documentos Demo</p>

                <div className="mt-2 rounded-xl bg-default-900 p-2.5 text-white md:mt-3 md:p-3">
                  <p className="text-[7px] text-white/50 md:text-[9px]">Último documento</p>
                  <p className="text-sm leading-tight font-semibold md:text-lg">SETT0000005</p>
                  <span className="mt-1 inline-block rounded-full bg-emerald-400/15 px-1.5 py-0.5 text-[6px] text-emerald-300 md:text-[8px]">sin validez fiscal</span>
                </div>

                <div className="mt-2.5 space-y-1.5 md:mt-4 md:space-y-2">
                  {[
                    { number: 'SETT0000005', status: 'Aceptada', chip: 'bg-emerald-100 text-emerald-700' },
                    { number: 'SETT0000004', status: 'Aceptada', chip: 'bg-emerald-100 text-emerald-700' },
                    { number: 'SETT0000003', status: 'En proceso', chip: 'bg-sky-100 text-sky-700' },
                    { number: 'SETT0000002', status: 'Aceptada', chip: 'bg-emerald-100 text-emerald-700' },
                    { number: 'SETT0000001', status: 'Rechazada', chip: 'bg-amber-100 text-amber-700' },
                    { number: 'SETT0000000', status: 'Aceptada', chip: 'bg-emerald-100 text-emerald-700' },
                  ].map((invoice) => (
                    <div key={invoice.number} className="flex items-center justify-between rounded-lg bg-default-100 px-2 py-1.5 md:px-2.5 md:py-2">
                      <span className="font-mono text-[7px] font-semibold text-default-800 md:text-[9px]">{invoice.number}</span>
                      <span className={`rounded-full px-1.5 py-0.5 text-[6px] font-medium md:text-[8px] ${invoice.chip}`}>{invoice.status}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-around border-t border-default-100 px-3 py-2">
                <Icon icon="tabler:home" className="size-3 text-default-900 md:size-4" />
                <Icon icon="tabler:file-invoice" className="size-3 text-default-300 md:size-4" />
                <Icon icon="tabler:key" className="size-3 text-default-300 md:size-4" />
                <Icon icon="tabler:settings" className="size-3 text-default-300 md:size-4" />
              </div>
            </div>
          </div>

          <div className="order-2 flex flex-col items-center md:order-3 md:ms-10 lg:items-end">
            <div className="text-center md:text-start lg:max-w-xl">
              <h3 className="text-default-900 mb-5 text-2xl font-medium tracking-tight lg:text-4xl">Todo lo que incluye</h3>

              <div className="relative z-30 inline-block rounded-2xl bg-white p-2 text-left shadow-2xl">
                <div className="bg-default-100 flex flex-col gap-3 rounded-2xl p-4 md:p-5">
                  {sandboxIncludes.map((item) => (
                    <div key={item} className="flex items-start gap-2.5">
                      <span className="mt-0.5 inline-flex size-4 shrink-0 items-center justify-center rounded-full bg-primary-2 text-white">
                        <Icon icon="tabler:check" className="size-2.5" />
                      </span>
                      <span className="text-default-700 text-sm font-medium md:text-base">{item}</span>
                    </div>
                  ))}
                  <div className="mt-1 flex items-center gap-2 border-t border-default-200 pt-3 text-xs text-default-500">
                    <Icon icon="tabler:clock-hour-4" className="size-4" />
                    Demo disponible 6:00 a.m.–10:00 p.m.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-body-bg absolute top-auto -bottom-18 left-0 z-20 h-30 w-full blur-[20px] md:h-40 md:blur-[35px] lg:-bottom-30 lg:h-55"></div>
      </div>

      <Image src={cloud04} alt="" className="pointer-events-none absolute -bottom-12.5 -left-25 -z-20 h-72.5 w-218" />

      <Image src={cloud01} alt="" className="pointer-events-none absolute inset-e-25 -bottom-25 -z-6 h-72.5 w-224 -translate-x-1/2 lg:z-10" />

      <Image src={cloud04} alt="" className="pointer-events-none absolute inset-e-0 top-auto -bottom-50 z-0 h-87.5 w-full" />
    </section>
  )
}

export default Download
