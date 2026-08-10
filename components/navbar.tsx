'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Menu, X } from 'lucide-react'

const navLinks = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#proceso', label: 'Proceso' },
  { href: '#contacto', label: 'Contacto' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-bone-50/95 shadow-[0_1px_0_rgba(22,32,43,.12)] backdrop-blur-md' : 'bg-transparent'
    }`}>
      <nav className="container-nyd flex h-[76px] items-center justify-between">
        <a href="#" className={`flex items-center gap-3 ${scrolled ? 'text-night-900' : 'text-bone-50'}`} aria-label="NyDweb, inicio">
          <span className="flex h-8 w-8 items-center justify-center bg-petrol-600 text-sm font-black text-bone-50">N</span>
          <span className="font-display text-xl tracking-tight">NyD<span className={scrolled ? 'text-petrol-600' : 'text-petrol-100'}>web</span></span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className={`border-b border-transparent pb-1 text-sm transition-colors hover:border-terra-500 ${
              scrolled ? 'text-ink-700 hover:text-night-900' : 'text-bone-200 hover:text-bone-50'
            }`}>
              {link.label}
            </a>
          ))}
          <a href="#contacto" data-analytics-source="navbar_desktop" className={`inline-flex items-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-[.14em] transition-colors ${
            scrolled ? 'bg-night-900 text-bone-50 hover:bg-petrol-700' : 'border border-bone-100/40 text-bone-50 hover:bg-bone-50 hover:text-night-900'
          }`}>
            Hablemos <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <button type="button" onClick={() => setOpen(v => !v)} aria-expanded={open} aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          className={`lg:hidden ${scrolled || open ? 'text-night-900' : 'text-bone-50'}`}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-bone-200 bg-bone-50 lg:hidden">
          <div className="container-nyd flex flex-col gap-1 py-5">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)}
                className="border-b border-bone-200 py-4 font-display text-2xl text-night-900 hover:text-petrol-600">
                {link.label}
              </a>
            ))}
            <a href="#contacto" data-analytics-source="navbar_mobile" onClick={() => setOpen(false)}
              className="mt-4 inline-flex items-center justify-center gap-2 bg-night-900 px-5 py-4 text-xs font-bold uppercase tracking-[.14em] text-bone-50">
              Hablemos <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
