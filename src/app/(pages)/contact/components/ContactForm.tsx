'use client'

import contactImage from '@/assets/images/locations/contact-image.webp'
import { Icon } from '@iconify/react'
import { FormEvent, useState } from 'react'

type Status = 'idle' | 'loading' | 'success' | 'error'

const WHATSAPP_URL = 'https://wa.link/jmr94d'

const ContactForm = () => {
  const [status, setStatus] = useState<Status>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status === 'loading') return

    const data = new FormData(event.currentTarget)
    setStatus('loading')
    setErrorMessage('')

    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'contact',
          source: 'contact-page',
          name: String(data.get('name') ?? ''),
          company: String(data.get('subject') ?? ''),
          email: String(data.get('email') ?? ''),
          stack: String(data.get('message') ?? ''),
          page: window.location.pathname,
        }),
      })
      const result = (await response.json().catch(() => ({}))) as { ok?: boolean; error?: string }

      if (!response.ok || !result.ok) {
        setStatus('error')
        setErrorMessage(result.error || 'No pudimos registrar tu solicitud. Intenta de nuevo o escríbenos por WhatsApp.')
        return
      }

      setStatus('success')
    } catch {
      setStatus('error')
      setErrorMessage('No pudimos registrar tu solicitud. Revisa tu conexión o escríbenos por WhatsApp.')
    }
  }

  return (
    <section className="pt-32.5 md:pt-36 lg:pt-50">
      <div className="container">
        <div className="mb-12 text-center lg:mb-20">
          <span className="border-default-200 text-default-800 inline-block rounded-full border bg-white px-5 py-1 text-sm font-medium md:py-1.5">Contacto</span>

          <h1 className="text-default-900 my-2.5 text-4xl font-medium tracking-tight md:text-5xl lg:text-[90px]">Solicita tu sandbox</h1>

          <p className="mx-auto md:w-lg">Cuéntanos qué ERP, POS o stack usas y te contactamos con los datos para probar el ambiente Demo.</p>
        </div>

        <div className="overflow-hidden rounded-2xl bg-white shadow-xl md:flex">
          <div className="relative order-2! flex min-h-90 items-center justify-center overflow-hidden md:order-1 md:min-h-125 md:w-6/8 lg:w-2/5" style={{ backgroundImage: `url(${contactImage.src})` }}>
            <div className="absolute inset-0 bg-black/30"></div>
            <div className="relative z-10 -mb-40 w-full max-w-65 overflow-hidden rounded-[2rem] border-[6px] border-black bg-white text-left shadow-2xl lg:max-w-84">
              <div className="flex items-center justify-between px-4 py-2.5">
                <span className="text-[9px] font-semibold text-default-900">9:41</span>
                <span className="inline-flex items-center gap-1 text-[8px] text-emerald-600">
                  <span className="size-1 rounded-full bg-emerald-500"></span>
                  sandbox
                </span>
              </div>
              <div className="px-4">
                <p className="text-[8px] font-medium tracking-wider text-default-400 uppercase">Colfact API</p>
                <p className="text-base font-semibold text-default-900">Facturación</p>
                <div className="mt-3 rounded-xl bg-default-900 p-3 text-white">
                  <p className="text-[9px] text-white/50">Documento Demo</p>
                  <p className="text-base leading-tight font-semibold">SETT0000005</p>
                  <span className="mt-1 inline-block rounded-full bg-emerald-400/15 px-1.5 py-0.5 text-[7px] text-emerald-300">sin validez fiscal</span>
                </div>
                <div className="mt-3 space-y-2 pb-3">
                  {[
                    { number: 'SETT0000005', status: 'Aceptada', chip: 'bg-emerald-100 text-emerald-700' },
                    { number: 'SETT0000004', status: 'Aceptada', chip: 'bg-emerald-100 text-emerald-700' },
                    { number: 'SETT0000003', status: 'En proceso', chip: 'bg-sky-100 text-sky-700' },
                  ].map((invoice) => (
                    <div key={invoice.number} className="flex items-center justify-between rounded-lg bg-default-100 px-2.5 py-2">
                      <span className="font-mono text-[9px] font-semibold text-default-800">{invoice.number}</span>
                      <span className={`rounded-full px-1.5 py-0.5 text-[8px] font-medium ${invoice.chip}`}>{invoice.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="order-1! px-5 py-7.5 md:order-2 md:p-5 lg:w-3/5 lg:p-12.5">
            {status === 'success' ? (
              <div className="flex h-full min-h-90 flex-col items-start justify-center" role="status" aria-live="polite">
                <span className="inline-flex size-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                  <Icon icon="tabler:circle-check" className="size-7" />
                </span>
                <h2 className="text-default-900 mt-5 text-2xl font-medium md:text-3xl">¡Solicitud recibida!</h2>
                <p className="text-default-600 mt-3 max-w-md text-base leading-relaxed md:text-lg">
                  Recibimos tu solicitud. El equipo te contactará con los datos de configuración del ambiente Demo. Si tienes prisa, escríbenos por WhatsApp.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-default-900 inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-medium text-white transition-all hover:scale-95"
                  >
                    <Icon icon="tabler:brand-whatsapp" className="size-5" />
                    Hablar por WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="bg-default-200 text-default-900 inline-flex items-center justify-center rounded-full px-7 py-3.5 font-medium transition-all hover:scale-95"
                  >
                    Enviar otra solicitud
                  </button>
                </div>
              </div>
            ) : (
              <form id="contact-form" className="space-y-3.5 md:space-y-8" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 lg:gap-8">
                  <div className="flex flex-col">
                    <label htmlFor="name" className="text-default-600 mb-2.5 text-sm font-medium">
                      Tu nombre*
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      placeholder="Dennis Barrett"
                      required
                      className="bg-default-200/80 text-default-800 placeholder:text-default-600 w-full rounded-xl border-none px-5 py-4 transition-all focus:ring-2 focus:ring-slate-200 focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label htmlFor="subject" className="text-default-600 mb-2.5 text-sm font-medium">
                      Empresa
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      placeholder="Nombre de tu empresa"
                      className="bg-default-200/80 text-default-800 placeholder:text-default-600 w-full rounded-xl border-none px-5 py-4 transition-all focus:ring-2 focus:ring-slate-200 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex flex-col">
                  <label htmlFor="email" className="text-default-600 mb-2.5 text-sm font-medium">
                    Email corporativo*
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="tu@empresa.com"
                    required
                    className="bg-default-200/80 text-default-800 placeholder:text-default-600 w-full rounded-xl border-none px-5 py-4 transition-all focus:ring-2 focus:ring-slate-200 focus:outline-none"
                  />
                </div>

                <div className="flex flex-col">
                  <label htmlFor="message" className="text-default-600 mb-2.5 text-sm font-medium">
                    ¿Qué ERP, POS o stack usas?
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Ej: ERP propio, POS, SAP, Node.js"
                    className="bg-default-200/80 text-default-800 placeholder:text-default-600 w-full resize-none rounded-xl border-none px-5 py-4 transition-all focus:ring-2 focus:ring-slate-200 focus:outline-none"
                  ></textarea>
                </div>

                {status === 'error' && (
                  <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-relaxed text-red-700">
                    {errorMessage}{' '}
                    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">
                      Escríbenos por WhatsApp
                    </a>
                    .
                  </div>
                )}

                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="bg-default-900 rounded-full px-8 py-4 font-medium text-white shadow-xl transition-all hover:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === 'loading' ? 'Enviando…' : 'Solicitar sandbox'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactForm
