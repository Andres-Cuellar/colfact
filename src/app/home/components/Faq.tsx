'use client'

import { Icon } from '@iconify/react'
import Link from 'next/link'
import { useState } from 'react'

type AccordionItemType = {
  id: string
  question: string
  answer: string
}

const faqItemsData: AccordionItemType[] = [
  {
    id: 'hs-collapse-one',
    question: '¿Cómo obtengo las credenciales del ambiente Demo?',
    answer: 'Solicita el sandbox en doc.conexusit.com/sandbox, confirma tu correo adjuntando el RUT y soporte de Colfact te entrega GuidEmpresa, GuidOrigen, GuidSistemaIntegrado, HashSeguridad y los datos de numeración.',
  },
  {
    id: 'hs-collapse-two',
    question: '¿SetDocument OK significa que la DIAN aceptó el documento?',
    answer: 'No. OK en SetDocument solo indica que Colfact recibió el documento. La aceptación se confirma con las consultas de trazabilidad: PROCE mientras la DIAN responde, OK si la acepta o ERROR con el motivo en Detalles.',
  },
  {
    id: 'hs-collapse-three',
    question: '¿Cuándo está disponible el ambiente Demo?',
    answer: 'Todos los días de 6:00 a. m. a 10:00 p. m. (hora de Colombia). Después del encendido puede tardar hasta 20 minutos en estar operativo. Envía los documentos al ambiente de habilitación de la DIAN: las validaciones son reales, pero sin validez fiscal.',
  },
  {
    id: 'hs-collapse-four',
    question: '¿Qué necesito para emitir mi primera factura?',
    answer: 'Credenciales Demo, una resolución de numeración (puedes consultarla con ConsultarResolucionList) y enviar el JSON de tu documento con SetDocument usando la fecha y hora actuales de Colombia (UTC-5).',
  },
  {
    id: 'hs-collapse-five',
    question: '¿Cómo anulo una factura?',
    answer: 'Con una nota crédito que referencie la factura. Si la factura ya tiene aceptación expresa o tácita registrada ante la DIAN, emite una nota crédito sin referencia con código de operación 22.',
  },
  {
    id: 'hs-collapse-six',
    question: '¿Qué hago si un documento queda en PROCE?',
    answer: 'No lo reenvíes: puede generar un rechazo por número ya transmitido. Colfact reintenta automáticamente ante la DIAN; consulta con intervalos crecientes y, si sigue en PROCE después de 30 minutos, escribe a soporte.',
  },
  {
    id: 'hs-collapse-seven',
    question: '¿Puedo integrar sin escribir código?',
    answer: 'Sí. Cualquier herramienta con HTTP Request (n8n, Make o Zapier) puede enviar el JSON de SetDocument por HTTPS y consultar el estado con GetTransaccion o GetTransaccionbyIdentificacion. La colección oficial de Postman trae 20 ejemplos listos para copiar.',
  },
  {
    id: 'hs-collapse-eight',
    question: '¿Puedo usar Claude, Codex o ChatGPT para hacer la integración?',
    answer: 'Sí. La documentación expone llms.txt y una versión en Markdown por página; la guía “Usar con asistentes de IA” incluye un prompt listo para copiar y reglas para que el asistente no invente campos ni pida credenciales.',
  },
]

const Faq = () => {
  const [activeId, setActiveId] = useState<string | null>('hs-collapse-one')

  const toggleAccordion = (id: string) => {
    setActiveId(activeId === id ? null : id)
  }

  return (
    <section className="py-6 md:pb-10 lg:py-25">
      <div className="container">
        <div className="grid grid-cols-1 items-start gap-7.5 md:grid-cols-3 lg:grid-cols-12 lg:gap-25">
          <div className="col-span-1 space-y-10 lg:col-span-5 lg:space-y-20">
            <div className="space-y-4">
              <span className="border-default-200 text-default-800 mb-2.5 inline-block rounded-full border bg-white px-5 py-1.5 text-sm font-medium">Preguntas frecuentes</span>
              <h2 className="text-default-950 text-2xl leading-normal font-medium tracking-normal md:text-4xl lg:text-5xl">Preguntas frecuentes</h2>
            </div>

            <div className="space-y-6 rounded-2xl bg-white p-5 shadow-xl shadow-zinc-200/50 md:p-7.5">
              <div className="bg-primary-1 flex size-12.5 items-center justify-center rounded-full shadow-lg">
                <Icon icon="lucide:headset" className="size-6 text-white" />
              </div>
              <div className="space-y-6">
                <h3 className="text-default-950 mb-3.5 text-xl font-medium md:text-2xl">¿No encuentras tu respuesta?</h3>
                <Link href="/contact" className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-brand-deep px-8.5 text-nowrap text-white shadow-xl transition-all duration-300 hover:scale-95">
                  <span className="relative inline-flex flex-col items-center transition-transform duration-300 group-hover:-translate-y-full">
                    <span className="flex h-14 items-center gap-3">
                      <span className="font-medium">Hablar con el equipo</span>
                    </span>
                    <span className="absolute top-full flex h-14 items-center gap-3">
                      <span className="font-medium">Hablar con el equipo</span>
                    </span>
                  </span>
                </Link>
              </div>
            </div>
          </div>

          <div className="col-span-2 space-y-4 lg:col-span-7">
            <div className="space-y-2.5 lg:col-span-7 lg:space-y-4">
              {faqItemsData.map((item) => {
                const isOpen = activeId === item.id
                return (
                  <div key={item.id} className={`rounded-2xl border border-zinc-100 bg-white shadow-sm ${isOpen ? 'shadow-md' : ''} transition-all duration-300`}>
                    <button onClick={() => toggleAccordion(item.id)} className={`inline-flex w-full items-center justify-between p-3.5 text-start font-bold transition hover:text-zinc-500 lg:p-5 ${isOpen ? 'text-default-950' : 'text-default-900'}`} aria-controls={item.id} aria-expanded={isOpen}>
                      <h3 className="text-base font-medium md:text-xl">{item.question}</h3>
                      <div className={`bg-default-200 relative flex size-6.5 shrink-0 items-center justify-center rounded-full transition-transform duration-300 md:size-8.5 ${isOpen ? 'rotate-45' : 'rotate-0'}`}>
                        <Icon icon="lucide:plus" className="text-default-800 size-3 md:size-5" />
                      </div>
                    </button>
                    <div id={item.id} className={`w-full overflow-hidden transition-[max-height] duration-300 ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
                      <div className="px-3.5 pb-3.5 text-base leading-normal text-zinc-500 md:text-lg md:leading-relaxed lg:px-5 lg:pb-5">{item.answer}</div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Faq
