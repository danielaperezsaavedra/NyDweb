"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-white/10 bg-[#07111f]/85 shadow-[0_8px_30px_rgba(0,0,0,0.2)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        
        {/* Logo */}
        <Link
          href="/"
          aria-label="NyDweb - Inicio"
          className="group flex items-center gap-3"
        >
          {/* Símbolo ND */}
          <div
            className="
              relative flex h-10 w-10 items-center justify-center
              overflow-hidden rounded-xl
              border border-blue-400/30
              bg-blue-500/10
              shadow-[0_0_20px_rgba(59,130,246,0.15)]
              transition-all duration-300
              group-hover:scale-105
              group-hover:border-blue-400/60
              group-hover:bg-blue-500/20
              group-hover:shadow-[0_0_30px_rgba(59,130,246,0.35)]
            "
          >
            {/* Glow interno */}
            <span
              className="
                absolute inset-0
                bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.25),transparent_70%)]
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
                text-[13px]
                font-black
                leading-none
                tracking-[-0.12em]
                text-blue-400
                transition-all duration-300
                group-hover:text-blue-300
              "
            >
              ND
            </span>
          </div>

          {/* Nombre */}
          <span
            className="
              text-xl
              font-bold
              tracking-tight
              text-white
              transition-colors duration-300
              group-hover:text-blue-300
            "
          >
            NyDweb
          </span>
        </Link>

        {/* Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          <Link
            href="/"
            className="text-sm font-medium text-white/70 transition-colors hover:text-blue-400"
          >
            Inicio
          </Link>

          <Link
            href="/servicios"
            className="text-sm font-medium text-white/70 transition-colors hover:text-blue-400"
          >
            Servicios
          </Link>

          <Link
            href="/proyectos"
            className="text-sm font-medium text-white/70 transition-colors hover:text-blue-400"
          >
            Proyectos
          </Link>

          <Link
            href="/nosotros"
            className="text-sm font-medium text-white/70 transition-colors hover:text-blue-400"
          >
            Nosotros
          </Link>

          <Link
            href="/contacto"
            className="
              rounded-full
              border border-blue-400/30
              bg-blue-500/10
              px-5 py-2.5
              text-sm font-semibold
              text-blue-300
              transition-all duration-300
              hover:border-blue-400/60
              hover:bg-blue-500/20
              hover:text-white
              hover:shadow-[0_0_25px_rgba(59,130,246,0.2)]
            "
          >
            Hablemos
          </Link>
        </nav>
      </div>
    </header>
  );
}