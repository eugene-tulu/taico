"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";

const nav = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Why Us", href: "#why-us" },
  { label: "Values", href: "#values" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "border-b border-cream/10 bg-forest/95 shadow-lg shadow-forest/20 backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-forest/70 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-[90rem] items-center justify-between px-5 sm:px-10">
        <Link href="#top" className="flex items-baseline gap-3 py-2" onClick={() => setOpen(false)}>
          <span className="font-display text-[1.65rem] font-bold leading-none tracking-tight text-cream">
            TAICO
          </span>
          <span className="hidden text-[0.625rem] font-semibold uppercase tracking-[0.34em] text-gold sm:inline">
            Events Ltd
          </span>
        </Link>

        <nav className="hidden items-center gap-9 lg:flex" aria-label="Primary">
          {nav.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link text-[0.8125rem] font-medium tracking-wide text-cream/85 transition-colors hover:text-cream"
            >
              <span className="mr-1.5 text-[0.625rem] font-semibold text-gold/80">
                {String(i + 1).padStart(2, "0")}
              </span>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={site.phoneHref}
            className="hidden rounded-full border border-cream/35 px-5 py-2.5 text-[0.8125rem] font-semibold text-cream transition-all hover:border-gold hover:bg-gold hover:text-forest md:inline-flex"
          >
            {site.phoneDisplay}
          </a>
          <a
            href="#contact"
            className="hidden rounded-full bg-gold px-5 py-2.5 text-[0.8125rem] font-semibold text-forest transition-colors hover:bg-cream sm:inline-flex"
          >
            Plan an event
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/35 text-cream lg:hidden"
          >
            <span className="relative block h-3 w-5" aria-hidden="true">
              <span
                className={`absolute left-0 top-0 h-px w-full bg-current transition-all duration-300 ${
                  open ? "top-1/2 rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-1/2 h-px w-full bg-current transition-all duration-300 ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-px w-full bg-current transition-all duration-300 ${
                  open ? "bottom-1/2 -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-cream/10 px-5 pb-8 pt-2 lg:hidden" aria-label="Mobile">
          {[...nav, { label: "Contact", href: "#contact" }].map((item, i) => (
            <a
              key={item.href + item.label}
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex items-baseline gap-4 border-b border-cream/10 py-4 font-display text-2xl font-semibold text-cream"
            >
              <span className="text-xs font-bold text-gold">
                {String(i + 1).padStart(2, "0")}
              </span>
              {item.label}
            </a>
          ))}
          <a
            href={site.phoneHref}
            className="mt-6 block text-center rounded-full bg-gold py-3.5 font-semibold text-forest"
          >
            Call {site.phoneDisplay}
          </a>
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-forest text-cream">
      <div className="relative isolate overflow-hidden">
        <Image
          src="/images/cta-banner.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest via-forest/80 to-forest/40" aria-hidden="true" />
        <div className="relative mx-auto flex max-w-[90rem] flex-col gap-8 px-5 py-20 sm:px-10 sm:py-24 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-2xl font-display text-3xl font-medium leading-[1.12] tracking-tight sm:text-4xl">
            Every great event starts with a conversation.{" "}
            <em className="font-normal italic text-gold">Let’s have one.</em>
          </p>
          <a
            href="#contact"
            className="arrow-link shrink-0 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-forest transition-colors hover:bg-cream"
          >
            Plan your event <span className="arr" aria-hidden="true">→</span>
          </a>
        </div>
      </div>

      <div className="mx-auto max-w-[90rem] px-5 pb-10 pt-16 sm:px-10">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-display text-4xl font-bold tracking-tight">TAICO Events Ltd</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/65">
              A premium event and brand experience company. Registered in
              Kenya · Based in Nairobi · Serving clients nationwide.
            </p>
            <p className="mt-8 font-display text-xl italic text-gold">
              “Let’s create exceptional brand experiences.”
            </p>
          </div>
          <div className="grid grid-cols-1 gap-10 text-sm min-[420px]:grid-cols-2 sm:grid-cols-3 lg:col-span-7">
            <nav aria-label="Footer">
              <p className="mb-4 text-[0.6875rem] font-semibold uppercase tracking-[0.28em] text-gold">
                Explore
              </p>
              <ul className="space-y-2.5 text-cream/75">
                {nav.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="inline-block py-0.5 transition-colors hover:text-gold">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <p className="mb-4 text-[0.6875rem] font-semibold uppercase tracking-[0.28em] text-gold">
                Contact
              </p>
              <ul className="space-y-2.5 text-cream/75">
                <li>
                  <a href={site.phoneHref} className="inline-block py-0.5 transition-colors hover:text-gold">
                    {site.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-block py-0.5 transition-colors hover:text-gold">
                    WhatsApp — chat now
                  </a>
                </li>
                <li>
                  <a href={`mailto:${site.email}`} className="inline-block py-0.5 transition-colors hover:text-gold">
                    {site.email}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${site.emailAlt}`} className="inline-block py-0.5 transition-colors hover:text-gold">
                    {site.emailAlt}
                  </a>
                </li>
                <li className="pt-1 leading-relaxed">
                  {site.addressLine1}
                  <br />
                  {site.addressLine2}
                  <br />
                  {site.addressLine3}
                </li>
              </ul>
            </div>
            <div>
              <p className="mb-4 text-[0.6875rem] font-semibold uppercase tracking-[0.28em] text-gold">
                Social
              </p>
              <ul className="space-y-2.5 text-cream/75">
                <li>
                  <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="inline-block py-0.5 transition-colors hover:text-gold">
                    Instagram — @taico_events
                  </a>
                </li>
                <li>
                  <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="inline-block py-0.5 transition-colors hover:text-gold">
                    Facebook — Taico Events
                  </a>
                </li>
                <li>
                  <a href={site.tiktok} target="_blank" rel="noopener noreferrer" className="inline-block py-0.5 transition-colors hover:text-gold">
                    TikTok — @taicoeventske
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-2 border-t border-cream/12 pt-6 text-xs text-cream/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 TAICO Events Ltd. All rights reserved.</p>
          <p>Corporate Events · Brand Activations · Merchandise · Branding</p>
        </div>
      </div>
    </footer>
  );
}
