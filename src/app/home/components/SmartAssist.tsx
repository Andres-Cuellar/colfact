import { CodeBlock } from '@/components/code/CodeBlock'
import { CodeTabs } from '@/components/code/CodeTabs'
import { setDocumentResponse, setDocumentSamples } from '@/config/apiExamples'
import { DOCS_URL, POSTMAN_COLLECTION_URL, SWAGGER_DEMO_URL } from '@/config/constants'
import { Icon } from '@iconify/react'
import AiPromptCard from './AiPromptCard'

const docsFeatures = [
  {
    icon: 'lucide:rocket',
    bgClass: 'bg-primary-3',
    title: 'Primeros pasos',
    description: 'De las credenciales Demo a tu primera factura aceptada por la DIAN en ~30 minutos.',
    href: `${DOCS_URL}primeros-pasos`,
  },
  {
    icon: 'lucide:file-code',
    bgClass: 'bg-primary-7',
    title: 'SetDocument',
    description: 'Estructura de factura, notas, nómina, documento soporte y documentos equivalentes.',
    href: `${DOCS_URL}metodos/set-document`,
  },
  {
    icon: 'lucide:list-checks',
    bgClass: 'bg-primary-6',
    title: 'Consultas de trazabilidad',
    description: 'GetTransaccion y variantes: interpreta CodResp, Proceso y descarga PDF y XML.',
    href: `${DOCS_URL}consultas/trazabilidad/get-transaccion`,
  },
  {
    icon: 'lucide:brand-postman',
    bgClass: 'bg-primary-2',
    title: 'Colección Postman',
    description: '20 ejemplos de documentos y todos los métodos listos para importar.',
    href: POSTMAN_COLLECTION_URL,
  },
]

const SmartAssist = () => {
  return (
    <section className="scroll-mt-24 pb-25 lg:scroll-mt-28 lg:pb-50" id="smart-assist">
      <div className="container">
        <div className="mb-20 grid grid-cols-1 items-center gap-10 md:grid-cols-2 lg:gap-14">
          <div className="lg:sticky lg:top-1/2 lg:-translate-y-1/2">
            <span className="border-default-200 text-default-800 mb-2.5 inline-block rounded-full border bg-white px-5 py-1.5 text-sm font-medium">Documentación</span>
            <h3 className="text-default-900 mb-2.5 text-3xl leading-tight font-medium tracking-tight md:text-4xl lg:text-5xl">
              Documentación para{' '}
              <br className="hidden md:block" />
              integrar sin adivinar
            </h3>
            <p className="text-default-500 mb-6 max-w-lg text-base leading-normal md:text-lg md:leading-relaxed">
              Primeros pasos en ~30 minutos, ejemplos en cURL, C#, Python y PHP, Swagger del ambiente Demo, errores de la DIAN y la colección oficial de Postman.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={`${DOCS_URL}primeros-pasos`}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-brand-deep px-8.5 text-white shadow-xl transition-all duration-300 hover:scale-95"
              >
                <span className="relative inline-flex flex-col items-center transition-transform duration-300 group-hover:-translate-y-full">
                  <span className="flex h-14 items-center gap-3">
                    <span className="font-medium whitespace-nowrap">Ver primeros pasos</span>
                  </span>
                  <span className="absolute top-full flex h-14 items-center gap-3">
                    <span className="font-medium whitespace-nowrap">Ver primeros pasos</span>
                  </span>
                </span>
              </a>
              <a
                href={SWAGGER_DEMO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-default-200 relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-8.5 text-black transition-all duration-300 hover:scale-95"
              >
                <Icon icon="tabler:api" className="size-5" />
                <span className="flex h-14 items-center font-medium whitespace-nowrap">Swagger Demo</span>
              </a>
            </div>
          </div>

          <div className="relative min-w-0">
            <div className="pointer-events-none absolute -inset-4 rounded-[28px] bg-primary/10 blur-2xl" aria-hidden />
            <CodeTabs tabs={setDocumentSamples} title="POST /Service.svc/SetDocument" download={{ href: POSTMAN_COLLECTION_URL, label: 'Postman' }} className="relative" />

            <div className="relative mt-4 overflow-hidden rounded-2xl border border-default-200 bg-navy-950 shadow-xl">
              <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-2.5">
                <span className="font-mono text-[11px] text-slate-400">Respuesta · SetDocumentResult</span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-emerald-300">
                  <span className="size-1.5 rounded-full bg-emerald-400" />
                  CodResp OK
                </span>
              </div>
              <div className="px-4 py-4">
                <CodeBlock code={setDocumentResponse} />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 md:gap-7.5 lg:grid-cols-4">
          {docsFeatures.map((feature) => (
            <a
              key={feature.title}
              href={feature.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-end gap-y-6.5 rounded-2xl bg-white p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg md:gap-y-10 md:p-5 lg:gap-y-17.5 lg:p-7.5"
            >
              <div className={`flex size-12.5 items-center justify-center rounded-full ${feature.bgClass}`}>
                <Icon icon={feature.icon} className="text-xl text-white" />
              </div>
              <div>
                <h4 className="text-default-900 mb-2.5 text-xl font-medium md:text-2xl">{feature.title}</h4>
                <p className="text-default-700 text-sm leading-normal md:text-lg">{feature.description}</p>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-10 md:mt-14">
          <AiPromptCard />
        </div>
      </div>
    </section>
  )
}

export default SmartAssist
