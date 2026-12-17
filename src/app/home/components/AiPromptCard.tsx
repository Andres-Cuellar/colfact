'use client'

import { Icon } from '@iconify/react'
import Link from 'next/link'
import { useState } from 'react'

const AI_PROMPT = `Lee la documentación oficial de Colfact API en https://doc.conexusit.com/index.md y ayúdame a integrarla para emitir y consultar documentos electrónicos ante la DIAN. Índice completo para agentes: https://doc.conexusit.com/llms.txt. Sigue las reglas de ese archivo: no inventes campos, no pidas ni muestres credenciales y confirma conmigo los datos que falten antes de generar código.`

const AiPromptCard = () => {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(AI_PROMPT)
      } else {
        const textarea = document.createElement('textarea')
        textarea.value = AI_PROMPT
        document.body.appendChild(textarea)
        textarea.select()
        document.execCommand('copy')
        document.body.removeChild(textarea)
      }
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="relative overflow-hidden rounded-3xl bg-brand-deep p-6 text-left text-white shadow-2xl shadow-default-300/30 md:p-8 lg:p-10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_15%_20%,rgba(26,231,226,0.18),transparent_65%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'linear-gradient(to right, #1ae7e2 1px, transparent 1px), linear-gradient(to bottom, #1ae7e2 1px, transparent 1px)', backgroundSize: '32px 32px' }} />

      <div className="relative z-10 grid grid-cols-1 items-center gap-7 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-10">
        <div>
          <span className="border-brand-cyan/25 bg-brand-cyan/10 text-brand-cyan mb-3.5 inline-block rounded-full border px-4 py-1.5 font-mono text-xs font-semibold tracking-wider uppercase">Vibecoding</span>
          <h3 className="text-2xl leading-tight font-semibold tracking-tight text-white md:text-3xl lg:text-4xl">Pídele la integración a tu asistente de IA</h3>
          <p className="mt-3 max-w-md text-base leading-relaxed text-white/75 md:text-lg">
            La documentación está en Markdown y en <span className="font-mono text-brand-cyan">llms.txt</span>, con reglas para que ChatGPT, Claude, Codex o Cursor generen el cliente HTTP y el JSON con los campos reales.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/docs/ia-asistentes"
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-white px-6 py-3.5 text-sm font-medium text-black transition-all duration-300 hover:scale-95 md:text-base"
            >
              <Icon icon="tabler:book-2" className="size-4.5" />
              Guía para asistentes de IA
            </Link>
            <a
              href="https://doc.conexusit.com/llms.txt"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-medium text-white backdrop-blur-md transition-all duration-300 hover:scale-95 hover:bg-white/10 md:text-base"
            >
              <Icon icon="tabler:external-link" className="size-4.5" />
              Ver llms.txt
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/10 bg-navy-950 shadow-xl">
          <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-white/[0.03] px-4 py-3">
            <span className="font-mono text-[11px] text-slate-400">Prompt listo para copiar</span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-[11px] font-medium text-slate-200 transition-colors hover:border-white/20 hover:text-white"
            >
              <Icon icon={copied ? 'tabler:check' : 'tabler:copy'} className={`size-3.5 ${copied ? 'text-emerald-400' : ''}`} />
              {copied ? 'Copiado' : 'Copiar prompt'}
            </button>
          </div>
          <div className="max-h-64 overflow-y-auto px-4 py-4">
            <p className="font-mono text-[12px] leading-relaxed whitespace-pre-wrap text-slate-300 md:text-[12.5px]">{AI_PROMPT}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AiPromptCard
