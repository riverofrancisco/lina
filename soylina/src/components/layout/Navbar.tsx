"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { IconMenu2, IconX } from "@tabler/icons-react";

const NAV_LINKS = [
  { label: "Shows", href: "/#servicios" },
  { label: "Música", href: "/#musica" },
  { label: "Galería", href: "/galeria" },
  { label: "Fechas", href: "/fechas" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-base-content/10 bg-base-100/90 backdrop-blur-md">
      <div className="navbar mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="navbar-start">
          <Link
            href="/"
            className="flex items-center gap-2.5 focus:outline-none"
            aria-label="Lina Rivero - Inicio"
          >
            <Image
              src="/pictures/logolight.png"
              alt="Logo Lina Rivero"
              width={28}
              height={28}
              className="h-7 w-7 object-contain"
              priority
            />
            <span className="font-display text-lg font-medium tracking-wide text-accent sm:text-xl">
              Lina Rivero
            </span>
          </Link>
        </div>

        <nav
          className="navbar-center hidden md:flex"
          aria-label="Navegación principal"
        >
          <ul className="flex items-center gap-7 text-sm text-base-content/75">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition-colors hover:text-accent"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar-end gap-2">
          <Link
            href="/#contratar"
            className="btn btn-primary btn-sm px-4 font-medium"
          >
            Contratar
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="btn btn-ghost btn-square btn-sm md:hidden"
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <IconX size={20} /> : <IconMenu2 size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-base-content/10 bg-base-100 px-4 py-4 md:hidden">
          <ul className="space-y-1">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm text-base-content/85 hover:bg-base-200 hover:text-accent"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/links"
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm text-base-content/65 hover:bg-base-200 hover:text-accent"
              >
                Links & Redes
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
