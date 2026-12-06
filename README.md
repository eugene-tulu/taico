# TAICO Events Ltd

Marketing site for TAICO Events Ltd — a Nairobi-based event and brand experience company.

## Stack

Next.js 16 (App Router) · React 19 · Tailwind CSS 4 · TypeScript

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Enquiries

There is no backend. The enquiry form composes a ready-to-send message and opens WhatsApp; a secondary link opens the same message in the visitor's email app. Nothing is stored on the site.

Contact details and social links live in `src/lib/site.ts`.

## Structure

- `src/app/page.tsx` — single-page marketing content
- `src/app/layout.tsx` — fonts, metadata, LocalBusiness JSON-LD
- `src/components/chrome.tsx` — header, footer, CTA band
- `src/components/enquiry-form.tsx` — WhatsApp / email enquiry form
- `src/components/reveal.tsx` — scroll-reveal wrapper

## Verified profiles

- Instagram: https://www.instagram.com/taico_events/
- Facebook: https://www.facebook.com/people/TAICO-Events/61578248637969/
- TikTok: https://www.tiktok.com/@taicoeventske
