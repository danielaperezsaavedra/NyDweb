'use client'

import { useState } from 'react'
import { track } from '@vercel/analytics'
import { ArrowRight, Mail, Phone } from 'lucide-react'

type ContactForm = { name:string; company:string; email:string; phone:string; message:string; service:string; budget:string; website:string }
const initialForm: ContactForm = { name:'', company:'', email:'', phone:'', message:'', service:'', budget:'', website:'' }

export default function Contact() {
  const [submitted,setSubmitted]=useState(false)
  const [isSubmitting,setIsSubmitting]=useState(false)
  const [errorMessage,setErrorMessage]=useState('')
  const [form,setForm]=useState<ContactForm>(initialForm)

  function handleChange(e: React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement|HTMLSelectElement>) {
    setForm({...form,[e.target.name]:e.target.value})
    if(errorMessage) setErrorMessage('')
  }

  async function handleSubmit(e:React.FormEvent) {
    e.preventDefault(); if(isSubmitting) return
    setErrorMessage(''); setIsSubmitting(true)
    try {
      const response=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(form)})
      const data=await response.json()
      if(!response.ok) throw new Error(data.error||'No se pudo enviar el mensaje.')
      track('contact_form_submitted',{source:'contact_section',service:form.service||'not_specified',budget:form.budget||'not_specified'})
      setSubmitted(true); setForm(initialForm)
    } catch(error) {
      track('contact_form_error',{source:'contact_section'})
      setErrorMessage(error instanceof Error ? error.message : 'No se pudo enviar el mensaje. Por favor, inténtalo nuevamente.')
    } finally { setIsSubmitting(false) }
  }

  return (
    <section id="contacto" className="bg-night-900 py-20 text-bone-100 md:py-28">
      <div className="container-nyd">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="eyebrow flex items-center gap-3 text-bone-300"><span className="h-px w-8 bg-terra-500" />Hablemos</p>
            <h2 className="mt-6 text-4xl leading-[1.1] md:text-[3.2rem]">¿Tienes una idea? <span className="italic text-petrol-100">Cuéntanosla.</span></h2>
            <p className="mt-7 max-w-md text-base leading-relaxed text-bone-300">
              Rellena el formulario y te respondemos lo antes posible. Sin compromisos, sin letra pequeña. Simplemente hablamos.
            </p>
            <div className="mt-10 space-y-5">
              <a href="mailto:neisserpinopaz@gmail.com" className="flex items-center gap-4 text-sm text-bone-100 hover:text-terra-500">
                <span className="flex h-10 w-10 items-center justify-center bg-white/5 text-petrol-500"><Mail className="h-4 w-4"/></span>
                neisserpinopaz@gmail.com
              </a>
              <div className="mt-10 space-y-5">
              <a href="mailto:daniela.saprez@gmail.com" className="flex items-center gap-4 text-sm text-bone-100 hover:text-terra-500">
                <span className="flex h-10 w-10 items-center justify-center bg-white/5 text-petrol-500"><Mail className="h-4 w-4"/></span>
                daniela.saprez@gmail.com
              </a>
              <a href="tel:+34684788718" className="flex items-center gap-4 text-sm text-bone-100 hover:text-terra-500">
                <span className="flex h-10 w-10 items-center justify-center bg-white/5 text-petrol-500"><Phone className="h-4 w-4"/></span>
                +34 684 78 87 18
              </a>
              <a href="tel:+34711279382" className="flex items-center gap-4 text-sm text-bone-100 hover:text-terra-500">
                <span className="flex h-10 w-10 items-center justify-center bg-white/5 text-petrol-500"><Phone className="h-4 w-4"/></span>
                +34 711 27 93 82
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-bone-50 p-7 text-ink-900 md:p-10">
              {submitted ? (
                <div className="py-12 text-center">
                  <p className="eyebrow text-petrol-600">Solicitud recibida</p>
                  <h3 className="mt-5 text-3xl">Gracias por confiar en NyDweb.</h3>
                  <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-ink-700">Hemos recibido tu mensaje y te responderemos lo antes posible.</p>
                  <button type="button" onClick={()=>{setSubmitted(false);setErrorMessage('')}} className="editorial-link mt-8 text-petrol-600">Enviar otro mensaje <ArrowRight className="h-3.5 w-3.5"/></button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-7" noValidate>
                  <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                    <label htmlFor="website">No rellenar</label><input id="website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={handleChange}/>
                  </div>
                  <div className="grid gap-7 sm:grid-cols-2">
                    <Field id="name" label="Nombre *" value={form.name} onChange={handleChange} required placeholder="Tu nombre" />
                    <Field id="company" label="Empresa" value={form.company} onChange={handleChange} placeholder="Tu empresa" />
                    <Field id="email" label="Correo electrónico *" type="email" value={form.email} onChange={handleChange} required placeholder="correo@ejemplo.com" />
                    <Field id="phone" label="Teléfono" type="tel" value={form.phone} onChange={handleChange} placeholder="+34 600 000 000" />
                  </div>
                  <div className="grid gap-7 sm:grid-cols-2">
                    <SelectField id="service" label="¿Qué necesitas? *" value={form.service} onChange={handleChange} required options={['Página web','Tienda online','Aplicación web','Rediseño web','Mantenimiento web','Marketing digital','Otro']} />
                    <SelectField id="budget" label="Presupuesto aproximado" value={form.budget} onChange={handleChange} options={['Prefiero hablarlo','Menos de 500 €','500 € – 1.000 €','1.000 € – 2.500 €','2.500 € – 5.000 €','Más de 5.000 €']} />
                  </div>
                  <div>
                    <label htmlFor="message" className="eyebrow block text-ink-500">Cuéntanos tu proyecto *</label>
                    <textarea id="message" name="message" required minLength={10} maxLength={3000} rows={5} value={form.message} onChange={handleChange} placeholder="Describe brevemente qué necesitas..." className="mt-3 w-full border-b border-bone-300 bg-transparent px-0 py-2 text-base text-ink-900 placeholder:text-ink-500/70 focus:border-petrol-600 focus:outline-none resize-none"/>
                  </div>
                  {errorMessage && <div role="alert" className="border-l-2 border-terra-500 bg-terra-100 px-4 py-3 text-sm text-ink-900">{errorMessage}</div>}
                  <button type="submit" disabled={isSubmitting} aria-busy={isSubmitting} className="inline-flex items-center gap-2 bg-petrol-600 px-7 py-4 text-xs font-bold uppercase tracking-[.14em] text-bone-50 transition-colors hover:bg-petrol-700 disabled:cursor-not-allowed disabled:opacity-60">
                    {isSubmitting ? 'Enviando...' : 'Solicitar presupuesto'} <ArrowRight className="h-3.5 w-3.5"/>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({id,label,type='text',value,onChange,required,placeholder}:{id:string;label:string;type?:string;value:string;onChange:(e:React.ChangeEvent<HTMLInputElement>)=>void;required?:boolean;placeholder:string}) {
  return <div><label htmlFor={id} className="eyebrow block text-ink-500">{label}</label><input id={id} name={id} type={type} required={required} maxLength={254} value={value} onChange={onChange} placeholder={placeholder} className="mt-3 w-full border-b border-bone-300 bg-transparent px-0 py-2 text-base text-ink-900 placeholder:text-ink-500/70 focus:border-petrol-600 focus:outline-none"/></div>
}
function SelectField({id,label,value,onChange,required,options}:{id:string;label:string;value:string;onChange:(e:React.ChangeEvent<HTMLSelectElement>)=>void;required?:boolean;options:string[]}) {
  return <div><label htmlFor={id} className="eyebrow block text-ink-500">{label}</label><select id={id} name={id} required={required} value={value} onChange={onChange} className="mt-3 w-full border-b border-bone-300 bg-transparent px-0 py-2 text-base text-ink-900 focus:border-petrol-600 focus:outline-none"><option value="" disabled={required}>Selecciona una opción</option>{options.map(o=><option key={o} value={o}>{o}</option>)}</select></div>
}
