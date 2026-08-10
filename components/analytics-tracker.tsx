'use client'

import { useEffect } from 'react'
import { track } from '@vercel/analytics'

const SECTION_IDS = ['servicios', 'nosotros', 'proyectos', 'proceso', 'faq', 'contacto']

export default function AnalyticsTracker() {
  useEffect(() => {
    const seen = new Set<string>()
    const sections = SECTION_IDS
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section))

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const id = entry.target.id
          if (seen.has(id)) return
          seen.add(id)
          track('section_viewed', { section: id })
        })
      },
      { threshold: 0.35 }
    )

    sections.forEach((section) => observer.observe(section))

    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null
      const link = target?.closest<HTMLAnchorElement>('a[href="#contacto"]')
      if (!link) return

      const source = link.dataset.analyticsSource || 'unknown'
      track('contact_cta_clicked', { source })
    }

    document.addEventListener('click', handleClick)

    return () => {
      observer.disconnect()
      document.removeEventListener('click', handleClick)
    }
  }, [])

  return null
}
