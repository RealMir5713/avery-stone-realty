"use client";

import { useState } from "react";
import { ArrowUpRight, CloseIcon, MenuIcon } from "./Icons";

const links = [
  { label: "Featured Home", href: "#residence" },
  { label: "About", href: "#about" },
  { label: "Neighborhood", href: "#neighborhood" },
  { label: "Client Stories", href: "#testimonials" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/95 text-white backdrop-blur-md">
      <div className="container-site flex h-[76px] items-center justify-between lg:h-[88px]">
        <a href="#top" aria-label="Avery Stone Realty home" className="group flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center border border-gold text-[13px] font-bold tracking-wider text-gold-light transition group-hover:bg-gold group-hover:text-white">
            AS
          </span>
          <span>
            <span className="font-display block text-[17px] leading-none tracking-[0.03em]">Avery Stone</span>
            <span className="mt-1 block text-[8px] font-bold uppercase tracking-[0.32em] text-white/50">Realty</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/65 hover:text-gold-light">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a href="#contact" className="inline-flex items-center gap-3 border border-gold px-5 py-3 text-[10px] font-bold uppercase tracking-[0.18em] text-gold-light hover:bg-gold hover:text-white">
            Schedule a Viewing <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center text-white lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
      </div>

      <div className={`overflow-hidden border-t border-white/10 bg-ink transition-all duration-300 lg:hidden ${open ? "max-h-[430px]" : "max-h-0 border-transparent"}`}>
        <nav className="container-site flex flex-col py-5" aria-label="Mobile navigation">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="border-b border-white/10 py-4 text-sm uppercase tracking-[0.14em] text-white/75 hover:text-gold-light">
              {link.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="button-primary mt-5">
            Schedule a Viewing <ArrowUpRight className="h-4 w-4" />
          </a>
        </nav>
      </div>
    </header>
  );
}
