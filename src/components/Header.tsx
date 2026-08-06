"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { siteContent } from "@/content";

export default function Header() {
  const { logoText, links, ctaLabel, ctaHref } = siteContent.nav;
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/90 backdrop-blur">
      <div className="container-boutique flex h-16 items-center justify-between md:h-20">
        <a href="#hero" className="shrink-0">
          <Image
            src="/logo/studio-li-logo.png"
            alt={logoText}
            width={553}
            height={243}
            priority
            className="h-9 w-auto md:h-11"
          />
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-muted transition-colors hover:text-fg"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={ctaHref}
            className="hidden rounded-full bg-fg px-5 py-2.5 text-sm font-bold text-bg transition-transform hover:scale-105 sm:inline-block"
          >
            {ctaLabel}
          </a>
          <button
            type="button"
            aria-label="תפריט"
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border lg:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-border bg-bg lg:hidden">
          <div className="container-boutique flex flex-col gap-1 py-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-base font-semibold text-fg hover:bg-bg-elevated"
              >
                {link.label}
              </a>
            ))}
            <a
              href={ctaHref}
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-fg px-5 py-3 text-center text-base font-bold text-bg sm:hidden"
            >
              {ctaLabel}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
