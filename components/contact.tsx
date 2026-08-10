'use client'

import { useState } from 'react'
import { track } from '@vercel/analytics'

type ContactForm = {
  name: string
  company: string
  email: string
  phone: string
  message: string
  service: string
  budget: string
  website: string
}

const initialForm: ContactForm = {
  name: '',
  company: '',
  email: '',
  phone: '',
  message: '',
  service: '',
  budget: '',
  website: '',
}

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [form, setForm] = useState<ContactForm>(initialForm)

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm({ ...form, [e.target.name]: e.target.value })
    if (errorMessage) setErrorMessage('')
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    if (isSubmitting) return

    setErrorMessage('')
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'No se pudo enviar el mensaje.')
      }

      track('contact_form_submitted', {
        source: 'contact_section',
        service: form.service || 'not_specified',
        budget: form.budget || 'not_specified',
      })

      setSubmitted(true)
      setForm(initialForm)
    } catch (error) {
      console.error(error)

      track('contact_form_error', {
        source: 'contact_section',
      })

      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'No se pudo enviar el mensaje. Por favor, inténtalo nuevamente.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  function handleNewMessage() {
    setSubmitted(false)
    setErrorMessage('')
  }

  return (
    <section id="contacto" className="py-24 px-6 bg-card/40">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Left: info */}
        <div>
          <p className="text-primary text-sm font-medium mb-3 uppercase tracking-widest">
            Contacto
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-balance leading-tight mb-6">
            ¿Tienes una idea?{' '}
            <span className="text-gradient">Cuéntanosla.</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-10">
            Rellena el formulario y te respondemos lo antes posible. Sin compromisos, sin letra
            pequeña. Simplemente hablamos.
          </p>

          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Correo electrónico</p>
                <p className="text-sm text-foreground font-medium">neisserpinopaz@gmail.com</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.24 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 6 6l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16a2 2 0 0 1 .27.92z" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Teléfono / WhatsApp</p>
                <p className="text-sm text-foreground font-medium">+34 684 78 87 18</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: form */}
        <div className="rounded-2xl border border-border bg-card p-8">
          {submitted ? (
            <div className="flex flex-col items-center justify-center text-center py-10 gap-4">
              <div className="w-14 h-14 rounded-full bg-primary/20 text-primary flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-7 h-7">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground">
                ¡Solicitud recibida!
              </h3>
              <p className="text-sm text-muted-foreground max-w-sm">
                Gracias por confiar en NyDweb. Hemos recibido tu mensaje y te responderemos lo antes posible.
              </p>
              <button
                type="button"
                onClick={handleNewMessage}
                className="mt-2 px-5 py-2.5 rounded-xl border border-border text-sm font-semibold text-foreground hover:bg-muted transition-colors"
              >
                Enviar otro mensaje
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
              {/* Honeypot anti-bot: invisible para usuarios reales. */}
              <div
                aria-hidden="true"
                className="absolute -left-[9999px] h-px w-px overflow-hidden"
              >
                <label htmlFor="website">No rellenar</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={handleChange}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="text-xs font-medium text-muted-foreground">
                    Nombre *
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    minLength={2}
                    maxLength={100}
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Tu nombre"
                    className="px-3.5 py-2.5 rounded-lg border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="company" className="text-xs font-medium text-muted-foreground">
                    Empresa (opcional)
                  </label>
                  <input
                    id="company"
                    name="company"
                    maxLength={120}
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Nombre de tu empresa"
                    className="px-3.5 py-2.5 rounded-lg border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-xs font-medium text-muted-foreground">
                    Correo electrónico *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    maxLength={254}
                    value={form.email}
                    onChange={handleChange}
                    placeholder="correo@ejemplo.com"
                    className="px-3.5 py-2.5 rounded-lg border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="phone" className="text-xs font-medium text-muted-foreground">
                    Teléfono (opcional)
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    maxLength={40}
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+34 600 000 000"
                    className="px-3.5 py-2.5 rounded-lg border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="service" className="text-xs font-medium text-muted-foreground">
                    ¿Qué necesitas? *
                  </label>
                  <select
                    id="service"
                    name="service"
                    required
                    value={form.service}
                    onChange={handleChange}
                    className="px-3.5 py-2.5 rounded-lg border border-input bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
                  >
                    <option value="" disabled>Selecciona una opción</option>
                    <option value="Aplicación web">Aplicación web</option>
                    <option value="Tienda online">Tienda online</option>
                    <option value="Rediseño web">Rediseño web</option>
                    <option value="Mantenimiento web">Mantenimiento web</option>
                    <option value="Marketing digital">Marketing digital</option>
                    <option value="Otro">Otro</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="budget" className="text-xs font-medium text-muted-foreground">
                    Presupuesto aproximado
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={form.budget}
                    onChange={handleChange}
                    className="px-3.5 py-2.5 rounded-lg border border-input bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
                  >
                    <option value="">Prefiero hablarlo</option>
                    <option value="0 € – 500 €">0 € – 500 €</option>
                    <option value="500 € – 1.000 €">500 € – 1.000 €</option>
                    <option value="1.000 € – 2.500 €">1.000 € – 2.500 €</option>
                    <option value="2.500 € – 5.000 €">2.500 € – 5.000 €</option>
                    <option value="Más de 5.000 €">Más de 5.000 €</option>
                  </select>
                </div>
              </div>
              
              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-xs font-medium text-muted-foreground">
                  Cuéntanos tu proyecto *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  minLength={10}
                  maxLength={3000}
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Describe brevemente qué necesitas..."
                  className="px-3.5 py-2.5 rounded-lg border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow resize-none"
                />
              </div>

              {errorMessage && (
                <div
                  role="alert"
                  className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
                >
                  {errorMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
                className="mt-2 w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? 'Enviando...' : 'Solicitar presupuesto'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
