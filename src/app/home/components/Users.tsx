import claudeLogo from '@/assets/images/integrations/claude.svg'
import codexLogo from '@/assets/images/integrations/codex.svg'
import csharpLogo from '@/assets/images/integrations/csharp.svg'
import curlLogo from '@/assets/images/integrations/curl.svg'
import makeLogo from '@/assets/images/integrations/make.svg'
import n8nLogo from '@/assets/images/integrations/n8n.svg'
import phpLogo from '@/assets/images/integrations/php.svg'
import postmanLogo from '@/assets/images/integrations/postman.svg'
import pythonLogo from '@/assets/images/integrations/python.svg'
import swaggerLogo from '@/assets/images/integrations/swagger.svg'
import zapierLogo from '@/assets/images/integrations/zapier.svg'
import { Icon } from '@iconify/react'
import Image, { StaticImageData } from 'next/image'
import Link from 'next/link'

export type StackCardType = {
  logo: StaticImageData
  name: string
  category: string
  description: string
  accent: string
  footer: string
}

export type StackGroupType = {
  id: string
  icon: string
  eyebrow: string
  title: string
  description: string
  items: StackCardType[]
}

const stackGroups: StackGroupType[] = [
  {
    id: 'automatizacion',
    icon: 'tabler:plug-connected',
    eyebrow: 'No-code',
    title: 'Automatización con n8n, Make o Zapier',
    description: 'Un nodo HTTP Request a SetDocument y listo. Después consultas el estado con GetTransaccion o GetTransaccionbyIdentificacion.',
    items: [
      {
        logo: n8nLogo,
        name: 'n8n',
        category: 'Automatización',
        description: 'Llama al Web Service desde un nodo HTTP Request y encadena SetDocument con la consulta de estado.',
        accent: '#EA4B71',
        footer: 'Consume el Web Service por HTTPS',
      },
      {
        logo: makeLogo,
        name: 'Make',
        category: 'Automatización',
        description: 'Envía el JSON de tu factura desde un escenario con HTTP Request y guarda la respuesta o el CUFE en tu CRM.',
        accent: '#8B5CF6',
        footer: 'Consume el Web Service por HTTPS',
      },
      {
        logo: zapierLogo,
        name: 'Zapier',
        category: 'Automatización',
        description: 'Conecta tu ERP o formularios con el Web Service mediante una acción de Webhooks o HTTP.',
        accent: '#FF4F00',
        footer: 'Consume el Web Service por HTTPS',
      },
    ],
  },
  {
    id: 'asistentes-ia',
    icon: 'tabler:sparkles',
    eyebrow: 'Vibecoding',
    title: 'Asistentes de IA y vibecoding',
    description: 'Pega llms.txt o la documentación en Markdown y genera el cliente HTTP y el JSON con los campos reales.',
    items: [
      {
        logo: claudeLogo,
        name: 'Claude',
        category: 'Asistente IA',
        description: 'Usa la documentación en Markdown y llms.txt para generar y revisar tu integración con la API.',
        accent: '#D97757',
        footer: 'Guía para asistentes de IA en /docs/ia-asistentes',
      },
      {
        logo: codexLogo,
        name: 'Codex',
        category: 'Asistente IA',
        description: 'Acelera el cliente HTTP y el JSON de SetDocument con la documentación lista para agentes.',
        accent: '#412991',
        footer: 'Guía para asistentes de IA en /docs/ia-asistentes',
      },
    ],
  },
  {
    id: 'codigo',
    icon: 'tabler:code',
    eyebrow: 'Código y referencia',
    title: 'Ejemplos oficiales, Postman y Swagger',
    description: 'Ejemplos oficiales en cURL, C#, Python y PHP, colección Postman con 20 ejemplos de documentos y Swagger del ambiente Demo.',
    items: [
      {
        logo: postmanLogo,
        name: 'Postman',
        category: 'Colección',
        description: 'Colección oficial con los 20 ejemplos de documentos y todos los métodos documentados.',
        accent: '#FF6C37',
        footer: 'Colección oficial en doc.conexusit.com',
      },
      {
        logo: swaggerLogo,
        name: 'Swagger',
        category: 'Referencia',
        description: 'Explora el contrato del servicio y prueba operaciones en el Swagger del ambiente Demo.',
        accent: '#85EA2D',
        footer: 'Swagger del ambiente Demo',
      },
      {
        logo: csharpLogo,
        name: 'C#',
        category: 'Lenguaje',
        description: 'Ejemplos oficiales con HttpClient y System.Text.Json para SetDocument y consultas de trazabilidad.',
        accent: '#512BD4',
        footer: 'Ejemplos en doc.conexusit.com',
      },
      {
        logo: pythonLogo,
        name: 'Python',
        category: 'Lenguaje',
        description: 'Ejemplos con requests y la fecha del documento en hora de Colombia (America/Bogota).',
        accent: '#3776AB',
        footer: 'Ejemplos en doc.conexusit.com',
      },
      {
        logo: phpLogo,
        name: 'PHP',
        category: 'Lenguaje',
        description: 'Ejemplos con cURL nativo y DateTimeZone de Colombia para reportar y consultar documentos.',
        accent: '#777BB4',
        footer: 'Ejemplos en doc.conexusit.com',
      },
      {
        logo: curlLogo,
        name: 'cURL',
        category: 'Terminal',
        description: 'Prueba cualquier método del Web Service por HTTPS desde tu terminal o pipeline.',
        accent: '#073551',
        footer: 'Ejemplos en doc.conexusit.com',
      },
    ],
  },
]

const StackCard = ({ item }: { item: StackCardType }) => (
  <article className="group border-default-200 relative flex flex-col justify-between rounded-2xl border bg-white p-5 text-left shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg md:p-6">
    <div>
      <div className="flex items-start justify-between gap-3">
        <div className="border-default-200 flex size-12 shrink-0 items-center justify-center rounded-xl border bg-white p-2.5 shadow-sm md:size-14 md:p-3">
          <Image src={item.logo} alt={`Logo de ${item.name}`} className="h-auto w-full object-contain" />
        </div>
        <span className="border-default-200 bg-default-100 text-default-700 rounded-full border px-2.5 py-1 text-[11px] font-medium">{item.category}</span>
      </div>
      <h4 className="text-default-900 mt-4 text-lg font-semibold tracking-tight md:text-xl">{item.name}</h4>
      <p className="text-default-600 mt-1.5 text-sm leading-relaxed md:text-[15px]">{item.description}</p>
    </div>
    <div className="text-default-500 mt-4 flex items-center gap-2 font-mono text-[11px]">
      <span className="size-1.5 shrink-0 rounded-full" style={{ backgroundColor: item.accent }} />
      <span>{item.footer}</span>
    </div>
  </article>
)

const Users = () => {
  return (
    <section className="scroll-mt-24 py-25 lg:scroll-mt-28 lg:py-40" id="integraciones">
      <div className="container">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 md:mb-14 md:flex-row md:items-end md:gap-8">
          <div>
            <span className="border-default-200 text-default-800 mb-3.5 inline-block rounded-full border bg-white px-5 py-1.5 text-sm font-medium">Integraciones</span>
            <h2 className="text-default-900 max-w-xl text-3xl leading-tight font-medium tracking-tight md:text-4xl lg:text-5xl">
              Conectado con tu stack,
              <br className="hidden md:block" />
              con o sin código
            </h2>
          </div>

          <div className="flex flex-col items-start space-y-2.5 text-start md:items-end md:justify-end md:text-right">
            <div className="text-primary-1 flex gap-1.75">
              <Icon icon="tabler:plug-connected" className="size-4" />
              <Icon icon="tabler:sparkles" className="size-4" />
              <Icon icon="tabler:api" className="size-4" />
              <Icon icon="tabler:brand-postman" className="size-4" />
            </div>
            <div className="text-default-600 text-lg font-medium">Automatización, asistentes de IA y ejemplos oficiales</div>
            <div className="text-default-500 text-sm">n8n · Make · Zapier · Claude · Codex · Postman · Swagger</div>
          </div>
        </div>

        <div className="flex flex-col gap-10 md:gap-14">
          {stackGroups.map((group) => (
            <div key={group.id}>
              <div className="mb-5 flex items-start gap-3 md:mb-6">
                <span className="bg-brand-soft text-brand-dark inline-flex size-10 shrink-0 items-center justify-center rounded-xl">
                  <Icon icon={group.icon} className="size-5" />
                </span>
                <div>
                  <p className="text-brand-dark font-mono text-[11px] font-semibold tracking-wider uppercase">{group.eyebrow}</p>
                  <h3 className="text-default-900 mt-0.5 text-xl font-semibold tracking-tight md:text-2xl">{group.title}</h3>
                  <p className="text-default-600 mt-1 max-w-2xl text-sm leading-relaxed md:text-base">{group.description}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {group.items.map((item) => (
                  <StackCard key={item.name} item={item} />
                ))}

                {group.id === 'asistentes-ia' && (
                  <Link
                    href="/docs/ia-asistentes"
                    className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-brand-deep/15 bg-brand-deep p-5 text-left text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl md:p-6"
                  >
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_0%,rgba(26,231,226,0.22),transparent_55%)]" />
                    <div className="relative z-10">
                      <div className="flex items-start justify-between gap-3">
                        <span className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-brand-cyan md:size-14">
                          <Icon icon="tabler:wand" className="size-5 md:size-6" />
                        </span>
                        <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white/80">Prompt listo</span>
                      </div>
                      <h4 className="mt-4 text-lg font-semibold tracking-tight text-white md:text-xl">Tu asistente favorito</h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-white/75 md:text-[15px]">
                        ChatGPT, Claude, Codex o Cursor: copia el prompt, pega <span className="font-mono text-brand-cyan">llms.txt</span> y pide la integración.
                      </p>
                    </div>
                    <div className="relative z-10 mt-4 flex items-center gap-2 font-mono text-[11px] text-brand-cyan">
                      <span>Ver guía para asistentes de IA</span>
                      <Icon icon="tabler:arrow-right" className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Users
