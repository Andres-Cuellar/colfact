import { Icon } from '@iconify/react'
import Image, { StaticImageData } from 'next/image'

import social01 from '@/assets/images/about/social-image-01.webp'
import social02 from '@/assets/images/about/social-image-02.webp'
import social03 from '@/assets/images/about/social-image-03.webp'
import social04 from '@/assets/images/about/social-image-04.webp'
import social05 from '@/assets/images/about/social-image-05.webp'
import social06 from '@/assets/images/about/social-image-06.webp'
import avatar01 from '@/assets/images/team/avatar-01.webp'
import avatar02 from '@/assets/images/team/avatar-02.webp'
import avatar03 from '@/assets/images/team/avatar-03.webp'

export type IntegrationCardType = {
  image: StaticImageData
  name: string
  category: string
  description: string
}

const integrationsData: IntegrationCardType[] = [
  {
    image: social01,
    name: 'n8n',
    category: 'Automatización',
    description: 'Dispara una factura desde cualquier nodo HTTP y recibe el resultado en el mismo flujo.',
  },
  {
    image: social02,
    name: 'Make',
    category: 'Automatización',
    description: 'Emite documentos desde un escenario y actualiza tu CRM con el webhook de respuesta.',
  },
  {
    image: social03,
    name: 'Zapier',
    category: 'No-code',
    description: 'Conecta tu CRM con facturación electrónica sin escribir una línea de código.',
  },
  {
    image: social04,
    name: 'GoHighLevel',
    category: 'CRM',
    description: 'Factura automáticamente cuando un deal pasa a "Ganado" en tu pipeline.',
  },
  {
    image: social05,
    name: 'HubSpot',
    category: 'CRM',
    description: 'Sincroniza negocios y documentos fiscales desde un solo lugar.',
  },
  {
    image: social06,
    name: 'Postman',
    category: 'Desarrollo',
    description: 'Prueba cada endpoint del sandbox con la colección lista para importar.',
  },
]

const Users = () => {
  return (
    <section className="scroll-mt-24 py-25 lg:scroll-mt-28 lg:py-50" id="integraciones">
      <div className="container">
        <div className="mb-8 flex flex-col items-end justify-between gap-4 md:mb-12.5 md:flex-row md:gap-8">
          <h2 className="text-default-900 text-3xl leading-tight font-medium tracking-tight md:w-lg md:text-4xl lg:text-5xl">Conectado con las herramientas que ya usas</h2>

          <div className="flex flex-col items-start justify-start space-y-2.5 text-start md:items-end md:justify-end">
            <div className="flex items-center justify-start md:justify-end">
              <div className="flex -space-x-4">
                <Image className="border-default-800 h-10 w-10 rounded-full border-2 object-cover" src={avatar01} alt="Equipo" />
                <Image className="border-default-800 h-10 w-10 rounded-full border-2 object-cover" src={avatar02} alt="Equipo" />
                <Image className="border-default-800 h-10 w-10 rounded-full border-2 object-cover" src={avatar03} alt="Equipo" />
                <div className="border-default-800 bg-default-900 flex h-10 w-10 items-center justify-center rounded-full border-2 text-[8px] font-medium text-white">+50</div>
              </div>
            </div>
            <div className="text-primary-1 flex gap-1.75">
              <Icon icon="tabler:plug-connected" className="size-4" />
              <Icon icon="tabler:webhook" className="size-4" />
              <Icon icon="tabler:code" className="size-4" />
              <Icon icon="tabler:api" className="size-4" />
              <Icon icon="tabler:brand-postman" className="size-4" />
            </div>
            <div className="text-default-600 text-lg font-medium">Compatible con tu stack</div>
          </div>
        </div>
      </div>

      <div className="relative flex gap-7.5 overflow-hidden">
        <div className="animate-marquee flex gap-7.5 py-4 whitespace-nowrap">
          {integrationsData.map((item) => (
            <div key={item.name} className="group relative flex h-75 w-95 flex-col justify-between overflow-hidden rounded-2xl p-7.5 md:h-128">
              <Image src={item.image} className="absolute inset-0 h-full w-full object-cover" alt={item.name} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20"></div>
              <div className="relative z-10">
                <p className="text-lg font-medium text-white">
                  {item.name} <span className="text-sm font-medium opacity-50">— {item.category}</span>
                </p>
              </div>
              <div className="relative z-10">
                <p className="text-lg leading-tight font-medium whitespace-normal text-white">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="animate-marquee flex gap-7.5 py-4 whitespace-nowrap">
          {integrationsData.map((item) => (
            <div key={item.name} className="group relative flex h-75 w-95 flex-col justify-between overflow-hidden rounded-2xl p-7.5 md:h-128">
              <Image src={item.image} className="absolute inset-0 h-full w-full object-cover" alt={item.name} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20"></div>
              <div className="relative z-10">
                <p className="text-lg font-medium text-white">
                  {item.name} <span className="text-sm font-medium opacity-50">— {item.category}</span>
                </p>
              </div>
              <div className="relative z-10">
                <p className="text-lg leading-tight font-medium whitespace-normal text-white">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Users
