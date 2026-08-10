import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000
const RATE_LIMIT_MAX = 5

type RateLimitEntry = {
  count: number
  resetAt: number
}

const globalForRateLimit = globalThis as typeof globalThis & {
  __nydwebContactRateLimit?: Map<string, RateLimitEntry>
}

const rateLimit =
  globalForRateLimit.__nydwebContactRateLimit ??
  new Map<string, RateLimitEntry>()

globalForRateLimit.__nydwebContactRateLimit = rateLimit

function getClientIp(request: NextRequest) {
  return (
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'unknown'
  )
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

function normalize(value: unknown, maxLength: number) {
  return typeof value === 'string'
    ? value.trim().slice(0, maxLength)
    : ''
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

function normalizePhone(phone: string) {
  return phone.replace(/[^\d+]/g, '')
}

function getWhatsAppUrl(phone: string) {
  const digits = phone.replace(/\D/g, '')
  if (!digits) return null

  const international =
    digits.startsWith('34') ? digits : `34${digits.replace(/^0+/, '')}`

  return `https://wa.me/${international}`
}

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request)
    const now = Date.now()
    const existing = rateLimit.get(ip)

    if (existing && now < existing.resetAt) {
      if (existing.count >= RATE_LIMIT_MAX) {
        return NextResponse.json(
          {
            error:
              'Has realizado demasiados intentos. Espera unos minutos antes de volver a intentarlo.',
          },
          { status: 429 }
        )
      }

      existing.count += 1
    } else {
      rateLimit.set(ip, {
        count: 1,
        resetAt: now + RATE_LIMIT_WINDOW_MS,
      })
    }

    const contentType = request.headers.get('content-type') || ''
    const contentLength = Number(request.headers.get('content-length') || 0)

    if (!contentType.includes('application/json')) {
      return NextResponse.json({ error: 'Solicitud no válida.' }, { status: 415 })
    }

    if (contentLength > 20_000) {
      return NextResponse.json({ error: 'La solicitud es demasiado grande.' }, { status: 413 })
    }

    // Honeypot: los usuarios reales nunca deberían completar este campo.
    const body = await request.json()

    if (body.website) {
      return NextResponse.json({ success: true }, { status: 200 })
    }

    const name = normalize(body.name, 100)
    const company = normalize(body.company, 120)
    const email = normalize(body.email, 254).toLowerCase()
    const phone = normalize(body.phone, 40)
    const message = normalize(body.message, 3000)
    const service = normalize(body.service, 80)
    const budget = normalize(body.budget, 80)

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Completa los campos obligatorios.' },
        { status: 400 }
      )
    }

    const allowedServices = new Set([
      'Página web',
      'Tienda online',
      'Aplicación web',
      'Rediseño web',
      'Mantenimiento web',
      'Marketing digital',
      'Otro',
    ])

    const allowedBudgets = new Set([
      'Menos de 500 €',
      '500 € – 1.000 €',
      '1.000 € – 2.500 €',
      '2.500 € – 5.000 €',
      'Más de 5.000 €',
      'Prefiero hablarlo',
    ])

    if (service && !allowedServices.has(service)) {
      return NextResponse.json({ error: 'Selecciona un servicio válido.' }, { status: 400 })
    }

    if (budget && !allowedBudgets.has(budget)) {
      return NextResponse.json({ error: 'Selecciona un presupuesto válido.' }, { status: 400 })
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: 'Introduce un correo electrónico válido.' },
        { status: 400 }
      )
    }

    if (name.length < 2 || message.length < 10) {
      return NextResponse.json(
        {
          error:
            'El nombre debe tener al menos 2 caracteres y el mensaje al menos 10.',
        },
        { status: 400 }
      )
    }

    if (phone && normalizePhone(phone).length < 7) {
      return NextResponse.json(
        { error: 'Revisa el número de teléfono introducido.' },
        { status: 400 }
      )
    }

    const safeName = escapeHtml(name)
    const safeCompany = escapeHtml(company || 'No indicada')
    const safeEmail = escapeHtml(email)
    const safePhone = escapeHtml(phone || 'No indicado')
    const safeService = escapeHtml(service || 'No indicado')
    const safeBudget = escapeHtml(budget || 'No indicado')
    const safeMessage = escapeHtml(message).replace(/\n/g, '<br />')
    const whatsappUrl = phone ? getWhatsAppUrl(phone) : null
    const submittedAt = new Intl.DateTimeFormat('es-ES', {
      dateStyle: 'full',
      timeStyle: 'short',
      timeZone: 'Europe/Madrid',
    }).format(new Date())

    const { error } = await resend.emails.send({
      from: 'NyDweb <onboarding@resend.dev>',
      to: ['neisserpinopaz@gmail.com'],
      replyTo: email,
      subject: `[Nuevo proyecto] ${name} — NyDweb`,
      html: `
        <div style="margin:0;background:#f4f4f5;padding:32px 16px;font-family:Arial,Helvetica,sans-serif;color:#18181b;">
          <div style="max-width:680px;margin:0 auto;background:#ffffff;border:1px solid #e4e4e7;border-radius:18px;overflow:hidden;">
            <div style="background:#18181b;padding:28px 32px;color:#ffffff;">
              <div style="font-size:12px;letter-spacing:2px;text-transform:uppercase;opacity:.7;margin-bottom:8px;">Nuevo contacto</div>
              <div style="font-size:28px;font-weight:700;">NyDweb</div>
              <div style="font-size:14px;opacity:.75;margin-top:6px;">Solicitud de proyecto desde la web</div>
            </div>

            <div style="padding:30px 32px;">
              <div style="background:#fafafa;border:1px solid #e4e4e7;border-radius:14px;padding:20px;margin-bottom:24px;">
                <div style="font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#71717a;margin-bottom:14px;">Datos del cliente</div>

                <p style="margin:8px 0;"><strong>Nombre:</strong> ${safeName}</p>
                <p style="margin:8px 0;"><strong>Empresa:</strong> ${safeCompany}</p>
                <p style="margin:8px 0;"><strong>Email:</strong> <a href="mailto:${safeEmail}" style="color:#18181b;">${safeEmail}</a></p>
                <p style="margin:8px 0;"><strong>Teléfono:</strong> ${safePhone}</p>
                <p style="margin:8px 0;"><strong>Servicio:</strong> ${safeService}</p>
                <p style="margin:8px 0;"><strong>Presupuesto:</strong> ${safeBudget}</p>
                <p style="margin:8px 0;color:#71717a;font-size:13px;"><strong>Recibido:</strong> ${escapeHtml(submittedAt)} (Madrid)</p>
              </div>

              <div style="margin-bottom:24px;">
                <div style="font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#71717a;margin-bottom:12px;">Mensaje / proyecto</div>
                <div style="background:#ffffff;border-left:4px solid #18181b;padding:16px 18px;font-size:15px;line-height:1.7;">${safeMessage}</div>
              </div>

              <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:24px;">
                <a href="mailto:${safeEmail}?subject=Re%3A%20Tu%20proyecto%20con%20NyDweb"
                   style="display:inline-block;background:#18181b;color:#ffffff;text-decoration:none;padding:12px 18px;border-radius:10px;font-size:14px;font-weight:700;">
                  Responder por email
                </a>
                ${
                  whatsappUrl
                    ? `<a href="${whatsappUrl}"
                         style="display:inline-block;background:#25D366;color:#ffffff;text-decoration:none;padding:12px 18px;border-radius:10px;font-size:14px;font-weight:700;">
                        Abrir WhatsApp
                       </a>`
                    : ''
                }
              </div>
            </div>

            <div style="border-top:1px solid #e4e4e7;padding:18px 32px;color:#71717a;font-size:12px;line-height:1.6;">
              Mensaje enviado desde el formulario de contacto de NyDweb.
            </div>
          </div>
        </div>
      `,
    })

    if (error) {
      console.error('Resend error:', error)

      return NextResponse.json(
        { error: 'No se pudo enviar el correo. Inténtalo de nuevo en unos minutos.' },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true }, { status: 200 })
  } catch (error) {
    console.error('Server error:', error)

    return NextResponse.json(
      { error: 'Error interno del servidor. Inténtalo de nuevo más tarde.' },
      { status: 500 }
    )
  }
}
