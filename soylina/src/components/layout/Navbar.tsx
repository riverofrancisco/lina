"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { IconMenu2, IconX } from "@tabler/icons-react";
import type { Dictionary } from "@/dictionaries";
import { SITE_CONFIG } from "@/lib/data/defaults";

interface NavbarProps {
  artistName: string;
  dict: Dictionary["navbar"];
}

export function Navbar({ artistName, dict }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const bookingHref = pathname === "/" ? "#contratar" : "/contratar";

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const navLinks = [
    { label: dict.links.shows, href: "/#servicios" },
    { label: dict.links.music, href: "/#musica" },
    { label: dict.links.gallery, href: "/galeria" },
    { label: dict.links.events, href: "/fechas" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-base-content/10 bg-base-100/90 backdrop-blur-md">
      <div className="navbar mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="navbar-start">
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70"
            aria-label={dict.homeAriaLabel}
          >
            <Image
              src={SITE_CONFIG.logoLight}
              alt={dict.logoAlt}
              width={28}
              height={28}
              className="h-7 w-7 object-contain"
              priority
            />
            <span className="font-display text-lg font-medium tracking-wide text-accent sm:text-xl">
              {artistName}
            </span>
          </Link>
        </div>

        <nav
          className="navbar-center hidden md:flex"
          aria-label={dict.navAriaLabel}
        >
          <ul className="flex items-center gap-7 text-sm text-base-content/75">
            {navLinks.map((item) => (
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
            href={bookingHref}
            className="btn btn-primary btn-sm px-4 font-medium"
          >
            {dict.cta}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="btn btn-ghost btn-square btn-sm md:hidden"
            aria-label={mobileOpen ? dict.closeMenuAria : dict.openMenuAria}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <IconX size={20} /> : <IconMenu2 size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-base-content/10 bg-base-100 px-4 py-4 md:hidden">
          <ul className="space-y-1">
            {navLinks.map((item) => (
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
                {dict.links.hub}
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
