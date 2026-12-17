import { NextRequest, NextResponse } from 'next/server'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type LeadPayload = {
  type: 'contact' | 'newsletter'
  source: string
  email: string
  name?: string
  company?: string
  stack?: string
  page?: string
}

const asString = (value: unknown, maxLength = 500) => (typeof value === 'string' ? value.trim().slice(0, maxLength) : '')

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>
  try {
    body = (await request.json()) as Record<string, unknown>
  } catch {
    return NextResponse.json({ ok: false, error: 'Solicitud inválida.' }, { status: 400 })
  }

  const type = body.type === 'newsletter' ? 'newsletter' : 'contact'
  const email = asString(body.email, 320)
  const name = asString(body.name, 120)
  const company = asString(body.company, 160)
  const stack = asString(body.stack, 1000)
  const source = asString(body.source, 80) || (type === 'newsletter' ? 'footer-newsletter' : 'contact-page')
  const page = asString(body.page, 300)

  if (!EMAIL_PATTERN.test(email)) {
    return NextResponse.json({ ok: false, error: 'Ingresa un email válido.' }, { status: 400 })
  }
  if (type === 'contact' && !name) {
    return NextResponse.json({ ok: false, error: 'Ingresa tu nombre.' }, { status: 400 })
  }

  const webhookUrl = process.env.N8N_WEBHOOK_URL
  if (!webhookUrl) {
    console.error('[lead] N8N_WEBHOOK_URL no está configurado; no se pudo enviar el lead.')
    return NextResponse.json({ ok: false, error: 'El formulario aún no está conectado. Escríbenos por WhatsApp mientras lo terminamos.' }, { status: 503 })
  }

  const lead: LeadPayload = { type, source, email, page: page || undefined }
  if (type === 'contact') {
    lead.name = name
    lead.company = company || undefined
    lead.stack = stack || undefined
  }

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...lead,
        submittedAt: new Date().toISOString(),
        userAgent: request.headers.get('user-agent') ?? '',
        referer: request.headers.get('referer') ?? '',
      }),
      cache: 'no-store',
    })

    if (!response.ok) {
      console.error('[lead] El webhook respondió con estado', response.status)
      return NextResponse.json({ ok: false, error: 'No pudimos registrar tu solicitud. Intenta de nuevo o escríbenos por WhatsApp.' }, { status: 502 })
    }
  } catch (error) {
    console.error('[lead] Error enviando al webhook:', error)
    return NextResponse.json({ ok: false, error: 'No pudimos registrar tu solicitud. Intenta de nuevo o escríbenos por WhatsApp.' }, { status: 502 })
  }

  return NextResponse.json({ ok: true })
}
