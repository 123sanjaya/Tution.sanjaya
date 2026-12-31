"use client";

import { useState } from "react";
import { GraduationCap, Menu, MessageCircle, X } from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/data/config";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const quickRegisterUrl = buildWhatsAppUrl(
    `Hello ${siteConfig.teacher.name}, I would like to register for your classes.`
  );

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#0B0F19]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <a href="#home" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-400 transition-colors group-hover:bg-amber-500 group-hover:text-slate-950">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <span className="block text-base font-bold tracking-tight text-white sm:text-lg">
              {siteConfig.academyName}
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-wider text-amber-400/90">
              {siteConfig.teacher.name}
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {siteConfig.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-amber-400"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={quickRegisterUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-amber-500/20 transition-all hover:bg-amber-400 hover:-translate-y-0.5"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp ලියාපදිංචිය
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-slate-700 p-2 text-slate-300 hover:border-amber-500/50 hover:text-amber-400 md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-slate-800 bg-[#0B0F19] px-4 py-4 md:hidden">
          <nav className="flex flex-col space-y-3" aria-label="Mobile">
            {siteConfig.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800/70 hover:text-amber-400"
              >
                {link.label}
              </a>
            ))}
            <a
              href={quickRegisterUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-amber-500 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-amber-400"
            >
              <MessageCircle className="h-4 w-4" />
              Register via WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
