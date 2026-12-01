'use client'

import { FormEvent } from 'react'

import contactImage from '@/assets/images/locations/contact-image.webp'

const ContactForm = () => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') ?? '')
    const company = String(data.get('subject') ?? '')
    const email = String(data.get('email') ?? '')
    const stack = String(data.get('message') ?? '')

    const subject = encodeURIComponent(`Solicitud de sandbox — ${company || name}`)
    const body = encodeURIComponent(`Nombre: ${name}\nEmpresa: ${company}\nEmail: ${email}\nStack / CRM: ${stack}`)
    window.location.href = `mailto:info@conexusit.com?subject=${subject}&body=${body}`
  }

  return (
    <section className="pt-32.5 md:pt-36 lg:pt-50">
      <div className="container">
        <div className="mb-12 text-center lg:mb-20">
          <span className="border-default-200 text-default-800 inline-block rounded-full border bg-white px-5 py-1 text-sm font-medium md:py-1.5">Contacto</span>

          <h1 className="text-default-900 my-2.5 text-4xl font-medium tracking-tight md:text-5xl lg:text-[90px]">Solicita tu sandbox</h1>

          <p className="mx-auto md:w-lg">Cuéntanos qué CRM o stack usas y te enviamos las credenciales de prueba en un día hábil.</p>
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
                <p className="text-[8px] font-medium tracking-wider text-default-400 uppercase">Conexus-IT</p>
                <p className="text-base font-semibold text-default-900">Facturación</p>
                <div className="mt-3 rounded-xl bg-default-900 p-3 text-white">
                  <p className="text-[9px] text-white/50">Emitidas este mes</p>
                  <p className="text-2xl leading-tight font-semibold">1.284</p>
                  <span className="mt-1 inline-block rounded-full bg-emerald-400/15 px-1.5 py-0.5 text-[7px] text-emerald-300">0 reales</span>
                </div>
                <div className="mt-3 space-y-2 pb-3">
                  {[
                    { number: 'FE-1042', status: 'Aceptada', chip: 'bg-emerald-100 text-emerald-700' },
                    { number: 'FE-1041', status: 'Aceptada', chip: 'bg-emerald-100 text-emerald-700' },
                    { number: 'FE-1040', status: 'Enviada', chip: 'bg-sky-100 text-sky-700' },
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
                  ¿Qué CRM o stack usas?
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Ej: GoHighLevel + n8n, HubSpot, Node.js"
                  className="bg-default-200/80 text-default-800 placeholder:text-default-600 w-full resize-none rounded-xl border-none px-5 py-4 transition-all focus:ring-2 focus:ring-slate-200 focus:outline-none"
                ></textarea>
              </div>

              <div className="pt-4">
                <button type="submit" className="bg-default-900 rounded-full px-8 py-4 font-medium text-white shadow-xl transition-all hover:scale-95">
                  Solicitar sandbox
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactForm
