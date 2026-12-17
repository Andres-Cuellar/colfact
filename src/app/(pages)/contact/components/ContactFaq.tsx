'use client'

import { Icon } from '@iconify/react'
import { useState } from 'react'

type ContactFaqType = {
  question: string
  answer: string
}

const contactFaqData: ContactFaqType[] = [
  {
    question: '¿Cómo recibo mis credenciales?',
    answer: 'Solicita el sandbox en doc.conexusit.com/sandbox, confirma tu correo adjuntando el RUT y soporte de Colfact te entrega los GUID, el hash de seguridad y los datos de configuración del ambiente Demo.',
  },
  {
    question: '¿La API emite facturas reales en el ambiente Demo?',
    answer: 'El ambiente Demo envía los documentos al ambiente de habilitación de la DIAN: las validaciones son reales, pero los documentos no tienen validez fiscal.',
  },
  {
    question: '¿Qué necesito para integrar mi ERP o POS?',
    answer: 'Credenciales Demo, una resolución de numeración y llamadas HTTPS al Web Service. Puedes usar cURL, C#, Python, PHP o la colección oficial de Postman.',
  },
  {
    question: '¿Cuándo está disponible el ambiente Demo?',
    answer: 'Todos los días de 6:00 a. m. a 10:00 p. m. (hora de Colombia). Después del encendido diario puede tardar hasta 20 minutos en estar operativo.',
  },
  {
    question: '¿Qué pasa cuando un documento queda en PROCE?',
    answer: 'La DIAN aún no ha respondido. No reenvíes el documento: Colfact reintenta automáticamente. Consulta con intervalos crecientes hasta obtener OK o ERROR.',
  },
]

const ContactFaq = () => {
  const [activeId, setActiveId] = useState<number | null>(0)

  const toggleAccordion = (id: number) => {
    setActiveId(activeId === id ? null : id)
  }

  return (
    <section className="md:pb-25 lg:pb-50">
      <div className="container">
        <div className="mb-8 space-y-3.5 text-center md:mb-12.5">
          <span className="border-default-200 text-default-800 inline-block rounded-full border bg-white px-5 py-1.5 text-sm font-medium">Preguntas frecuentes</span>

          <h3 className="text-2xl font-medium md:text-4xl lg:text-5xl">Preguntas frecuentes</h3>
        </div>

        <div className="hs-accordion-group mx-auto space-y-2.5 lg:w-3xl">
          {contactFaqData.map((faq, idx) => {
            const isOpen = activeId === idx
            return (
              <div key={idx} className={`hs-accordion hs-accordion-active:shadow-md rounded-2xl border border-zinc-100 bg-white shadow-sm transition-all duration-300 ${isOpen ? 'active' : ''}`}>
                <button type="button" onClick={() => toggleAccordion(idx)} aria-expanded={isOpen} className="hs-accordion-toggle hs-accordion-active:text-default-950 text-default-900 inline-flex w-full items-center justify-between p-3.5 text-start font-bold transition hover:text-zinc-500 lg:p-5">
                  <h3 className="text-base font-medium md:text-xl">{faq.question}</h3>
                  <div className="hs-accordion-active:rotate-45 bg-default-200 relative flex size-6.5 shrink-0 items-center justify-center rounded-full transition-transform duration-300 md:size-8.5">
                    <Icon icon="lucide:plus" className="text-default-800 size-3 md:size-5" />
                  </div>
                </button>

                <div className={`hs-accordion-content w-full overflow-hidden transition-[max-height] duration-300 ease-in-out ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
                  <div className="px-3.5 pb-3.5 text-base leading-normal text-zinc-500 md:text-lg md:leading-relaxed lg:px-5 lg:pb-5">{faq.answer}</div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ContactFaq
