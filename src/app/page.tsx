import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { EnquiryForm } from "@/components/enquiry-form";
import { site } from "@/lib/site";

/* ————— Data: verbatim from TAICO profile PDF (pages noted) ————— */
type Service = {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  lede: string;
  image: string;
  alt: string;
  items: string[];
  note: string;
};

const services: Service[] = [
  {
    id: "corporate",
    index: "01",
    eyebrow: "Corporate Events",
    title: "Runs like clockwork. Feels like theatre.",
    lede: "Professional event planning and execution for corporates, institutions, organisations, and brands seeking impactful and well-coordinated experiences.",
    image: "/images/corporate-main.jpg",
    alt: "Corporate event produced by TAICO Events",
    items: [
      "Conferences & Seminars",
      "Corporate Dinners & Galas",
      "Annual General Meetings (AGMs)",
      "Product Launches",
      "Award Ceremonies",
      "Team Building Events",
      "Networking Events",
      "Executive Meetings & Conferences",
    ],
    note: "We focus on professionalism, precision, and seamless coordination to ensure every corporate event reflects your brand standards.",
  },
  {
    id: "branding",
    index: "02",
    eyebrow: "Branding & Merchandise",
    title: "Your brand, worn, carried, remembered.",
    lede: "We help brands increase visibility and create memorable impressions through high-quality promotional branding and customised merchandise solutions.",
    image: "/images/branding-main.jpg",
    alt: "Branded merchandise produced by TAICO Events",
    items: [
      "Branded T-Shirts",
      "Corporate Merchandise",
      "Promotional Materials",
      "Staff Branding",
      "Event Branding",
      "Gift Hampers & Corporate Gifts",
      "Banners & Promotional Displays",
      "Brand Activations & Campaign Support",
    ],
    note: "Our branding solutions are designed to strengthen brand identity while creating impactful customer engagement experiences.",
  },
  {
    id: "social",
    index: "03",
    eyebrow: "Social Events",
    title: "Every celebration, choreographed.",
    lede: "We create stylish, memorable, and personalised social experiences tailored to every occasion and celebration.",
    image: "/images/social-main.jpg",
    alt: "Social celebration styled by TAICO Events",
    items: [
      "Weddings",
      "Birthdays & Kids’ Parties",
      "Ruracio & Introduction Ceremonies",
      "Bridal & Baby Showers",
      "Anniversaries",
      "Graduation Parties",
      "Picnics & Outdoor Setups",
      "Fundraisers",
      "Thanksgiving Celebrations",
      "Private Parties",
    ],
    note: "Every celebration deserves thoughtful planning, elegant styling, and unforgettable moments.",
  },
  {
    id: "decor",
    index: "04",
    eyebrow: "Décor & Styling",
    title: "Spaces people feel before they see.",
    lede: "Our décor and styling services transform spaces into visually stunning, immersive experiences for both corporate and social events.",
    image: "/images/decor-main.jpg",
    alt: "Event décor and styling by TAICO Events",
    items: [
      "Luxury Tent Setups",
      "Corporate Décor",
      "Themed Event Styling",
      "Floral Arrangements",
      "Table Styling",
      "Stage & Backdrop Design",
      "Lounge Setup & Space Planning",
      "Custom Colour Theme Coordination",
    ],
    note: "We combine creativity, elegance, and detail to create visually exceptional event environments.",
  },
];

const portfolioGroups = [
  {
    title: "Corporate",
    href: "#corporate",
    images: [
      { src: "/images/corporate-portfolio-1.jpg", alt: "TAICO corporate event" },
      { src: "/images/corporate-portfolio-2.jpg", alt: "TAICO corporate event" },
    ],
  },
  {
    title: "Branding & Merchandise",
    href: "#branding",
    images: [
      { src: "/images/branding-portfolio-1.jpg", alt: "TAICO branding work" },
      { src: "/images/branding-portfolio-2.jpg", alt: "TAICO branding work" },
      { src: "/images/branding-portfolio-3.jpg", alt: "TAICO branding work" },
    ],
  },
  {
    title: "Social",
    href: "#social",
    images: [
      { src: "/images/social-portfolio-1.jpg", alt: "TAICO social event" },
      { src: "/images/social-portfolio-2.jpg", alt: "TAICO social event" },
      { src: "/images/social-portfolio-3.jpg", alt: "TAICO social event" },
    ],
  },
  {
    title: "Décor & Styling",
    href: "#decor",
    images: [
      { src: "/images/decor-portfolio-1.jpg", alt: "TAICO décor and styling" },
      { src: "/images/decor-portfolio-2.jpg", alt: "TAICO décor and styling" },
      { src: "/images/decor-portfolio-3.jpg", alt: "TAICO décor and styling" },
    ],
  },
];

const whyUs = [
  {
    title: "Strategic Execution",
    body: "We align every event, activation, or branding campaign with your business objectives to ensure measurable impact and meaningful brand visibility.",
  },
  {
    title: "Creative Excellence",
    body: "Our team develops fresh, innovative concepts that help brands stand out while delivering memorable experiences for their audiences.",
  },
  {
    title: "Timely Delivery",
    body: "We work within strict timelines and ensure every project is executed efficiently without compromising on quality.",
  },
  {
    title: "Corporate Professionalism",
    body: "From communication to execution, we maintain high professional standards that make us reliable partners for corporates, institutions, and high-level stakeholders.",
  },
  {
    title: "Scalable Event Solutions",
    body: "Whether it’s an intimate executive event or a large nationwide activation campaign, we have the capacity to scale according to your needs.",
  },
  {
    title: "Nationwide Coordination",
    body: "We are equipped to plan and execute projects across Kenya through strong logistics planning and reliable vendor coordination.",
  },
];

const values = [
  { n: "01", title: "Excellence", body: "We are committed to delivering quality beyond expectations in every project." },
  { n: "02", title: "Creativity", body: "We bring fresh ideas that make every event and campaign unique." },
  { n: "03", title: "Integrity", body: "We uphold honesty, transparency, and professionalism in all our partnerships." },
  { n: "04", title: "Reliability", body: "We deliver on time and remain dependable throughout every project." },
  { n: "05", title: "Collaboration", body: "We work closely with clients, vendors, and teams to achieve outstanding results." },
];

const tickerItems = [
  "Corporate Events",
  "Brand Activations",
  "Merchandise",
  "Branding",
  "Décor & Styling",
  "Social Celebrations",
];

const W = "mx-auto w-full max-w-[90rem] px-5 sm:px-10";

export default function Home() {
  return (
    <>
      {/* ——— Hero ——— */}
      <section id="top" className="relative overflow-hidden bg-forest text-cream">
        <Image
          src="/images/hero.jpg"
          alt="TAICO Events — corporate events, brand activations, merchandise and branding"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-forest via-forest/45 to-forest/25"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest/70 via-transparent to-transparent" aria-hidden="true" />

        <div className={`${W} relative flex min-h-svh flex-col justify-end pb-14 pt-36`}>
          <Reveal>
            <p className="eyebrow text-gold">TAICO Events Ltd — Nairobi, Kenya</p>
          </Reveal>

          <Reveal delay={90}>
            <h1 className="mt-7 max-w-4xl font-display text-[2.9rem] font-medium leading-[1.02] tracking-tight sm:text-6xl lg:text-[5.25rem]">
              People don’t remember events.{" "}
              <em className="font-normal italic text-gold">They remember how they felt.</em>
            </h1>
          </Reveal>

          <Reveal delay={180}>
            <div className="mt-8 flex flex-col gap-8 border-t border-cream/20 pt-8 lg:flex-row lg:items-end lg:justify-between">
              <p className="max-w-xl text-base leading-relaxed text-cream/80 sm:text-lg">
                TAICO Events Ltd crafts corporate events, brand activations,
                merchandise, and branding that people actually feel —
                memorable experiences that drive visibility, engagement, and
                business growth.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  className="arrow-link rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-forest transition-colors hover:bg-cream"
                >
                  Start planning <span className="arr" aria-hidden="true">→</span>
                </a>
                <a
                  href="#portfolio"
                  className="arrow-link rounded-full border border-cream/40 px-7 py-3.5 text-sm font-semibold text-cream transition-colors hover:border-gold hover:text-gold"
                >
                  See the work <span className="arr" aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={260}>
            <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-cream/15 pt-7 text-sm sm:grid-cols-4">
              {[
                { k: "Based in", v: "Nairobi, Kenya" },
                { k: "Serving", v: "Clients nationwide" },
                { k: "Specialising in", v: "Events · Activations · Branding" },
                { k: "Follow the work", v: "@taico_events", href: site.instagram },
              ].map(({ k, v, href }) => (
                <div key={k}>
                  <dt className="text-[0.625rem] font-semibold uppercase tracking-[0.28em] text-gold/90">{k}</dt>
                  <dd className="mt-1.5 font-display text-base font-medium text-cream">
                    {href ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-gold"
                      >
                        {v}
                      </a>
                    ) : (
                      v
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* ——— Ticker ——— */}
      <div className="overflow-hidden bg-gold py-3.5" aria-hidden="true">
        <div className="animate-ticker flex w-max items-center whitespace-nowrap">
          {[...tickerItems, ...tickerItems, ...tickerItems, ...tickerItems].map((item, i) => (
            <span key={i} className="flex items-center font-display text-base font-semibold tracking-wide text-forest">
              <span className="px-7">{item}</span>
              <span className="text-forest/40">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ——— About / Vision / Mission ——— */}
      <section id="about" className="bg-cream">
        <div className={`${W} py-24 sm:py-32`}>
          <Reveal>
            <div className="flex items-center justify-between gap-6">
              <p className="eyebrow text-forest/70">01 — About Us</p>
              <p className="hidden text-[0.625rem] font-semibold uppercase tracking-[0.28em] text-forest/40 md:block">
                Registered in Kenya · Nairobi · Nationwide
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-14 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <Reveal>
                <h2 className="font-display text-4xl font-medium leading-[1.08] tracking-tight text-forest sm:text-5xl lg:text-[3.4rem]">
                  A premium event &amp; brand experience company,{" "}
                  <em className="font-normal italic text-gold">built on precision.</em>
                </h2>
              </Reveal>
              <Reveal delay={100}>
                <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink/75">
                  TAICO Events Ltd specialises in corporate events, promotional
                  campaigns, merchandise branding, and experiential
                  activations. We help brands create memorable experiences
                  that drive visibility, engagement, and business growth.
                </p>
                <p className="mt-5 max-w-2xl leading-relaxed text-ink/60">
                  Registered in Kenya and based in Nairobi, we serve clients
                  nationwide — from a single executive meeting to a
                  coast-to-coast activation campaign.
                </p>
              </Reveal>

              <div className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-forest/12 ring-1 ring-forest/12 sm:grid-cols-2">
                <Reveal className="bg-cream p-8">
                  <p className="text-[0.625rem] font-semibold uppercase tracking-[0.28em] text-gold">Our Vision</p>
                  <p className="mt-4 font-display text-lg leading-relaxed text-forest">
                    To become East Africa’s most trusted event and brand
                    experience company, known for delivering exceptional
                    corporate events, activations, and branding solutions.
                  </p>
                </Reveal>
                <Reveal delay={120} className="bg-cream p-8">
                  <p className="text-[0.625rem] font-semibold uppercase tracking-[0.28em] text-gold">Our Mission</p>
                  <p className="mt-4 font-display text-lg leading-relaxed text-forest">
                    To create impactful brand experiences through strategic
                    event planning, creative execution, and premium branding
                    solutions that help our clients grow their visibility and
                    influence.
                  </p>
                </Reveal>
              </div>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={140}>
                <figure className="relative">
                  <Image
                    src="/images/about.jpg"
                    alt="TAICO Events at work"
                    width={1003}
                    height={670}
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="aspect-[4/5] w-full rounded-2xl object-cover sm:aspect-auto lg:aspect-[4/5]"
                  />
                  <figcaption className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 rounded-xl bg-forest/85 px-5 py-4 backdrop-blur-sm">
                    <span className="font-display text-base italic leading-snug text-cream">
                      “Let’s create exceptional brand experiences.”
                    </span>
                    <span className="shrink-0 text-[0.625rem] font-semibold uppercase tracking-[0.24em] text-gold">
                      TAICO
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
              <Reveal delay={220}>
                <div className="mt-5 grid grid-cols-2 gap-5">
                  <Image
                    src="/images/vision-1.jpg"
                    alt="TAICO Events — vision in practice"
                    width={736}
                    height={493}
                    sizes="(min-width: 1024px) 20vw, 50vw"
                    className="aspect-[3/2] w-full rounded-xl object-cover"
                  />
                  <Image
                    src="/images/vision-2.jpg"
                    alt="TAICO Events — vision in practice"
                    width={736}
                    height={493}
                    sizes="(min-width: 1024px) 20vw, 50vw"
                    className="aspect-[3/2] w-full rounded-xl object-cover"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ——— Services ——— */}
      <section id="services" className="bg-forest text-cream">
        <div className={`${W} py-24 sm:py-32`}>
          <Reveal>
            <p className="eyebrow text-gold">02 — What We Do</p>
          </Reveal>
          <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <Reveal>
              <h2 className="max-w-2xl font-display text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]">
                Not four services.{" "}
                <em className="font-normal italic text-gold">One experience, end to end.</em>
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="max-w-sm leading-relaxed text-cream/70">
                Most clients don’t need “an event”. They need a room that
                makes people feel something — and a brand people remember on
                Monday. That’s the gap we close.
              </p>
            </Reveal>
          </div>

          <div className="mt-20">
            {services.map((service) => (
              <article
                key={service.id}
                id={service.id}
                className="group grid scroll-mt-28 gap-10 border-t border-cream/14 py-14 first:border-t-0 first:pt-0 lg:grid-cols-12 lg:gap-12 lg:py-16"
              >
                <Reveal className="lg:col-span-6">
                  <figure className="overflow-hidden rounded-2xl">
                    <Image
                      src={service.image}
                      alt={service.alt}
                      width={1308}
                      height={1350}
                      sizes="(min-width: 1024px) 48vw, 100vw"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                    />
                  </figure>
                </Reveal>
                <div className="lg:col-span-6 lg:py-2">
                  <Reveal>
                    <div className="flex items-baseline justify-between gap-4">
                      <p className="text-[0.625rem] font-semibold uppercase tracking-[0.28em] text-gold">
                        {service.index} — {service.eyebrow}
                      </p>
                      <a
                        href="#contact"
                        className="arrow-link text-sm text-cream/70 transition-colors hover:text-gold"
                      >
                        Enquire <span className="arr" aria-hidden="true">→</span>
                      </a>
                    </div>
                    <h3 className="mt-5 font-display text-3xl font-medium leading-[1.12] tracking-tight sm:text-4xl">
                      {service.title}
                    </h3>
                    <p className="mt-5 max-w-xl leading-relaxed text-cream/70">{service.lede}</p>
                  </Reveal>
                  <Reveal delay={110}>
                    <ul className="mt-8 grid gap-x-8 gap-y-0 border-t border-cream/14 sm:grid-cols-2">
                      {service.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-baseline gap-3 border-b border-cream/10 py-3 text-sm text-cream/85"
                        >
                          <span className="text-gold" aria-hidden="true">—</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-7 max-w-xl font-display text-lg italic leading-relaxed text-cream/80">
                      “{service.note}”
                    </p>
                  </Reveal>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ——— Portfolio ——— */}
      <section id="portfolio" className="bg-cream">
        <div className={`${W} py-24 sm:py-32`}>
          <Reveal>
            <p className="eyebrow text-forest/70">03 — Portfolio</p>
          </Reveal>
          <div className="mt-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <Reveal>
              <h2 className="font-display text-4xl font-medium leading-[1.08] tracking-tight text-forest sm:text-5xl lg:text-[3.4rem]">
                Proof,{" "}
                <em className="font-normal italic text-gold">not promises.</em>
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="max-w-sm text-sm leading-relaxed text-ink/60">
                Recent corporate, branding, social, and styling work. More is
                posted every week on Instagram and TikTok.
              </p>
            </Reveal>
          </div>

          <div className="mt-16 space-y-20">
            {portfolioGroups.map((group) => (
              <div key={group.title}>
                <Reveal>
                  <div className="flex items-baseline justify-between gap-4 border-b border-forest/15 pb-4">
                    <h3 className="font-display text-2xl font-medium text-forest">{group.title}</h3>
                    <a href={group.href} className="arrow-link text-sm text-forest/70 transition-colors hover:text-gold">
                      View service <span className="arr" aria-hidden="true">→</span>
                    </a>
                  </div>
                </Reveal>
                <div
                  className={`mt-7 grid gap-5 ${
                    group.images.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"
                  }`}
                >
                  {group.images.map((img, i) => (
                    <Reveal key={img.src} as="figure" delay={i * 110} className="overflow-hidden rounded-2xl">
                      <Image
                        src={img.src}
                        alt={img.alt}
                        width={822}
                        height={1350}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="aspect-[4/5] w-full object-cover transition-transform duration-[1200ms] ease-out hover:scale-[1.05]"
                      />
                    </Reveal>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <Reveal>
            <div className="mt-16 flex flex-col gap-4 border-t border-forest/15 pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
              <p className="text-ink/60">See the latest work — posted every week.</p>
              <div className="flex flex-wrap gap-x-7 gap-y-3">
                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="arrow-link text-forest/75 transition-colors hover:text-gold"
                >
                  Instagram — @taico_events <span className="arr" aria-hidden="true">→</span>
                </a>
                <a
                  href={site.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="arrow-link text-forest/75 transition-colors hover:text-gold"
                >
                  TikTok — @taicoeventske <span className="arr" aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ——— Why us ——— */}
      <section id="why-us" className="border-y border-forest/12 bg-cream-deep/60">
        <div className={`${W} py-24 sm:py-32`}>
          <Reveal>
            <p className="eyebrow text-forest/70">04 — Why Brands Work With Us</p>
          </Reveal>
          <Reveal>
            <h2 className="mt-10 max-w-3xl font-display text-4xl font-medium leading-[1.08] tracking-tight text-forest sm:text-5xl lg:text-[3.4rem]">
              Boring is the real competitor.{" "}
              <em className="font-normal italic text-gold">We’re not boring.</em>
            </h2>
          </Reveal>

          <div className="mt-16 grid gap-px overflow-hidden rounded-2xl bg-forest/12 ring-1 ring-forest/12 sm:grid-cols-2 lg:grid-cols-3">
            {whyUs.map((item, i) => (
              <Reveal key={item.title} as="article" delay={(i % 3) * 110} className="group bg-cream p-8 transition-colors duration-500 hover:bg-forest sm:p-9">
                <span className="font-display text-sm font-semibold tracking-widest text-gold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-display text-[1.4rem] font-medium leading-snug text-forest transition-colors duration-500 group-hover:text-cream">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/65 transition-colors duration-500 group-hover:text-cream/70">
                  {item.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ——— Values (full-bleed image) ——— */}
      <section id="values" className="relative overflow-hidden bg-forest text-cream">
        <Image
          src="/images/values.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-25"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-forest via-forest/70 to-forest" aria-hidden="true" />
        <div className={`${W} relative py-24 sm:py-32`}>
          <Reveal>
            <p className="eyebrow text-gold">05 — Core Values</p>
          </Reveal>
          <Reveal>
            <h2 className="mt-10 max-w-2xl font-display text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]">
              How we work is{" "}
              <em className="font-normal italic text-gold">who we are.</em>
            </h2>
          </Reveal>

          <ol className="mt-16 grid gap-px overflow-hidden rounded-2xl bg-cream/15 ring-1 ring-cream/15 sm:grid-cols-2 lg:grid-cols-5">
            {values.map((value, i) => (
              <Reveal key={value.n} as="li" delay={i * 90} className="bg-forest/80 p-7 backdrop-blur-sm sm:p-8">
                <span className="font-display text-lg font-semibold text-gold">{value.n}</span>
                <h3 className="mt-4 font-display text-xl font-medium">{value.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-cream/65">{value.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ——— Contact ——— */}
      <section id="contact" className="bg-cream">
        <div className={`${W} py-24 sm:py-32`}>
          <div className="grid gap-16 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Reveal>
                <p className="eyebrow text-forest/70">06 — Contact Us</p>
                <h2 className="mt-10 font-display text-4xl font-medium leading-[1.08] tracking-tight text-forest sm:text-5xl lg:text-[3.4rem]">
                  Let’s create exceptional{" "}
                  <em className="font-normal italic text-gold">brand experiences.</em>
                </h2>
                <p className="mt-7 max-w-md leading-relaxed text-ink/65">
                  Tell us about your event, activation, or campaign. We’ll
                  reply with a plan — not a price list. Pricing follows
                  purpose.
                </p>
              </Reveal>

              <Reveal delay={120}>
                <dl className="mt-12 divide-y divide-forest/12 border-y border-forest/12">
                  <div className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between">
                    <dt className="text-[0.625rem] font-semibold uppercase tracking-[0.28em] text-gold">Call / WhatsApp</dt>
                    <dd className="sm:text-right">
                      <a href={site.phoneHref} className="inline-block py-1 font-display text-xl font-medium text-forest transition-colors hover:text-gold">
                        {site.phoneDisplay}
                      </a>
                      <a
                        href={site.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 block py-2 text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-gold transition-colors hover:text-forest"
                      >
                        Chat on WhatsApp →
                      </a>
                    </dd>
                  </div>
                  <div className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between">
                    <dt className="text-[0.625rem] font-semibold uppercase tracking-[0.28em] text-gold">Email</dt>
                    <dd className="text-right">
                      <a href={`mailto:${site.email}`} className="block py-1 font-medium text-forest transition-colors hover:text-gold">{site.email}</a>
                      <a href={`mailto:${site.emailAlt}`} className="block py-1 font-medium text-forest/70 transition-colors hover:text-gold">{site.emailAlt}</a>
                    </dd>
                  </div>
                  <div className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between">
                    <dt className="text-[0.625rem] font-semibold uppercase tracking-[0.28em] text-gold">Visit</dt>
                    <dd className="max-w-xs text-right text-sm leading-relaxed text-ink/75">
                      {site.addressLine1}, {site.addressLine2}, {site.addressLine3}
                    </dd>
                  </div>
                  <div className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between">
                    <dt className="text-[0.625rem] font-semibold uppercase tracking-[0.28em] text-gold">Social</dt>
                    <dd className="flex flex-col gap-1 text-right text-sm text-ink/75">
                      <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="py-1.5 transition-colors hover:text-gold">
                        Instagram @taico_events
                      </a>
                      <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="py-1.5 transition-colors hover:text-gold">
                        Facebook Taico Events
                      </a>
                      <a href={site.tiktok} target="_blank" rel="noopener noreferrer" className="py-1.5 transition-colors hover:text-gold">
                        TikTok @taicoeventske
                      </a>
                    </dd>
                  </div>
                </dl>
              </Reveal>
            </div>

            <Reveal delay={160} className="lg:col-span-6">
              <EnquiryForm />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
