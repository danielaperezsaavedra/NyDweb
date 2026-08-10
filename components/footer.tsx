import { MapPin } from 'lucide-react'

const navLinks = [
  ['#servicios', 'Servicios'],
  ['#nosotros', 'Nosotros'],
  ['#proyectos', 'Proyectos'],
  ['#proceso', 'Proceso'],
  ['#contacto', 'Contacto'],
]

export default function Footer() {
  return (
    <footer className="border-t border-night-800 bg-night-900 text-bone-50">
      <div className="container-nyd py-16">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
          
          {/* BRAND */}
          <div>
            <a
              href="#"
              className="group inline-flex items-center gap-3"
              aria-label="NyDweb, inicio"
            >
              {/* Símbolo ND */}
              <span
                className="
                  relative flex h-10 w-10 items-center justify-center
                  overflow-hidden border
                  border-petrol-400/30
                  bg-petrol-500/10
                  transition-all duration-300
                  group-hover:scale-105
                  group-hover:border-petrol-400/60
                  group-hover:bg-petrol-500/20
                  group-hover:shadow-[0_0_25px_rgba(59,130,246,0.2)]
                "
              >
                {/* Glow */}
                <span
                  className="
                    absolute inset-0
                    bg-petrol-400/10
                    opacity-0
                    transition-opacity duration-300
                    group-hover:opacity-100
                  "
                />

                {/* ND */}
                <span
                  className="
                    relative z-10
                    select-none
                    text-[12px]
                    font-black
                    leading-none
                    tracking-[-0.12em]
                    text-petrol-300
                    transition-colors duration-300
                    group-hover:text-petrol-200
                  "
                >
                  ND
                </span>
              </span>

              {/* Nombre */}
              <span className="font-display text-xl font-bold tracking-tight">
                NyD
                <span className="text-petrol-300">web</span>
              </span>
            </a>

            <p className="mt-5 max-w-md text-sm leading-7 text-bone-300">
              Diseño web · Desarrollo web · Aplicaciones a medida.
              Soluciones digitales con criterio, desde Madrid.
            </p>

            <div className="mt-5 flex items-center gap-2 text-sm text-bone-400">
              <MapPin className="h-4 w-4 text-petrol-300" />
              Madrid, España
            </div>
          </div>

          {/* NAVEGACIÓN */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[.14em] text-bone-100">
              Navegación
            </h3>

            <nav className="mt-5 flex flex-col gap-3">
              {navLinks.map(([href, label]) => (
                <a
                  key={href}
                  href={href}
                  className="
                    w-fit
                    text-sm
                    text-bone-400
                    transition-all duration-300
                    hover:translate-x-1
                    hover:text-petrol-300
                  "
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>

          {/* CONTACTO */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[.14em] text-bone-100">
              ¿Tienes un proyecto?
            </h3>

            <p className="mt-5 text-lg font-medium leading-7 text-bone-100">
              Hablemos de lo que necesitas.
            </p>

            <a
              href="mailto:hola@nydweb.es"
              className="
                mt-5
                inline-flex
                items-center
                gap-2
                text-sm
                font-semibold
                text-petrol-300
                transition-all duration-300
                hover:gap-3
                hover:text-petrol-200
              "
            >
              hola@nydweb.es
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        {/* BOTTOM */}
        <div
          className="
            mt-16
            flex
            flex-col
            gap-3
            border-t
            border-bone-50/10
            pt-6
            text-xs
            text-bone-500
            md:flex-row
            md:items-center
            md:justify-between
          "
        >
          <p>
            © {new Date().getFullYear()} NyDweb. Todos los derechos reservados.
          </p>

          <p>
            Diseño & desarrollo web · Madrid
          </p>
        </div>
      </div>
    </footer>
  )
}