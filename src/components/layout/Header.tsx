"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Search, X } from "lucide-react";
import { navLinks } from "@/lib/nav";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-dark-surface-container-lowest border-b border-dark-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin h-20 flex items-center justify-between gap-gutter-lg">
        <Link
          href="/"
          className="flex items-center gap-gutter-md group focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded-sm"
        >
          <div className="w-9 h-9 border border-accent flex items-center justify-center rounded-sm">
            <span className="font-label text-label-md text-dark-primary">MR</span>
          </div>
          <div className="flex flex-col">
            <span className="font-headline text-title-md text-dark-on-surface tracking-tight">
              Musée des Réussites
            </span>
            <span className="font-label text-label-sm text-dark-outline uppercase tabular-nums">
              2006 — 2046
            </span>
          </div>
        </Link>

        <nav aria-label="Navigation principale" className="hidden lg:flex items-center gap-gutter-xl">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`py-gutter-xs border-b-2 transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent ${
                  isActive
                    ? "border-dark-primary text-dark-primary"
                    : "border-transparent text-dark-on-surface-variant hover:text-dark-on-surface"
                }`}
              >
                <span className="font-body text-label-lg uppercase">{link.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-gutter-md">
          <Link
            href="/explorer#recherche"
            aria-label="Rechercher dans les archives"
            className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-dark-outline-variant text-dark-on-surface transition-colors duration-state-change hover:border-accent hover:text-dark-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
          >
            <Search className="w-5 h-5" aria-hidden="true" />
          </Link>
          <button
            type="button"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm border border-dark-outline-variant text-dark-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
          >
            {open ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Navigation mobile"
          className="lg:hidden border-t border-dark-outline-variant bg-dark-surface-container-low px-gutter-lg py-gutter-md"
        >
          <div className="flex flex-col gap-gutter-sm">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`py-gutter-sm font-body text-label-lg uppercase focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded-sm ${
                    isActive ? "text-dark-primary" : "text-dark-on-surface-variant"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
