"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";

const services = [
  "Corporate Event",
  "Branding & Merchandise",
  "Social Event",
  "Décor & Styling",
  "Something else",
];

export function EnquiryForm() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [service, setService] = useState("");
  const [details, setDetails] = useState("");

  const message = [
    "Hello TAICO Events — I would like to plan an event.",
    name && `Name: ${name}`,
    contact && `Contact: ${contact}`,
    service && `Service: ${service}`,
    details && `Details: ${details}`,
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappHref = `${site.whatsapp}?text=${encodeURIComponent(message)}`;
  const emailHref = `mailto:${site.email}?subject=${encodeURIComponent(
    `Event enquiry — ${service || "New enquiry"}`,
  )}&body=${encodeURIComponent(message)}`;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    window.open(whatsappHref, "_blank", "noopener,noreferrer");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-forest p-8 text-cream shadow-2xl shadow-forest/25 sm:p-11"
    >
      <p className="text-[0.625rem] font-semibold uppercase tracking-[0.28em] text-gold">
        New enquiry
      </p>
      <h3 className="mt-3 font-display text-3xl font-medium">Plan your event</h3>
      <p className="mt-2 text-sm text-cream/60">
        Fill this in and send it straight to WhatsApp — nothing is stored on
        this site.
      </p>

      <label className="mt-8 block text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-cream/70">
        Your name
        <input
          required
          name="name"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="e.g. Amara Otieno"
          className="mt-2.5 w-full rounded-lg border border-cream/20 bg-transparent px-4 py-3.5 text-base normal-case tracking-normal text-cream placeholder:text-cream/35 outline-none transition-colors focus:border-gold"
        />
      </label>

      <label className="mt-6 block text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-cream/70">
        Phone or email
        <input
          required
          name="contact"
          type="text"
          value={contact}
          onChange={(event) => setContact(event.target.value)}
          placeholder="So we can reply"
          className="mt-2.5 w-full rounded-lg border border-cream/20 bg-transparent px-4 py-3.5 text-base normal-case tracking-normal text-cream placeholder:text-cream/35 outline-none transition-colors focus:border-gold"
        />
      </label>

      <label className="mt-6 block text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-cream/70">
        What are we creating?
        <select
          required
          name="service"
          value={service}
          onChange={(event) => setService(event.target.value)}
          className="mt-2.5 w-full rounded-lg border border-cream/20 bg-transparent px-4 py-3.5 text-base normal-case tracking-normal text-cream outline-none transition-colors focus:border-gold [&>option]:text-forest"
        >
          <option value="" disabled>
            Choose a service
          </option>
          {services.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </label>

      <label className="mt-6 block text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-cream/70">
        Tell us about it
        <textarea
          required
          name="details"
          rows={4}
          value={details}
          onChange={(event) => setDetails(event.target.value)}
          placeholder="Date, venue, guests — and the feeling you want in the room…"
          className="mt-2.5 w-full resize-y rounded-lg border border-cream/20 bg-transparent px-4 py-3.5 text-base normal-case tracking-normal text-cream placeholder:text-cream/35 outline-none transition-colors focus:border-gold"
        />
      </label>

      <button
        type="submit"
        className="arrow-link mt-9 w-full justify-center rounded-full bg-gold py-4 text-sm font-semibold text-forest transition-colors hover:bg-cream"
      >
        Send on WhatsApp <span className="arr" aria-hidden="true">→</span>
      </button>

      <p className="mt-4 text-center text-xs leading-relaxed text-cream/50">
        Prefer email?{" "}
        <a href={emailHref} className="inline-block py-1.5 font-semibold text-cream/80 underline underline-offset-4 transition-colors hover:text-gold">
          Send the same message by email
        </a>
        .
      </p>
    </form>
  );
}
