import ProgressiveReveal from '@/components/ProgressiveReveal';

const STACK_PILLS = [
  'Next.js & React',
  'WordPress',
  'Shopify',
  'Webflow',
  'OpenAI & Claude',
  'n8n & Make.com',
  'Technical SEO',
  'Local Map Pack',
  'Google & Meta Ads',
  'HubSpot & CRM',
  'WhatsApp & SMS AI',
  'Stripe & Booking APIs',
];

export default function ServicesBento() {
  return (
    <section id="services" className="py-20 sm:py-28 bg-bg scroll-mt-24">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12">
        <ProgressiveReveal>
          {/* Header */}
          <div className="max-w-2xl mb-12 sm:mb-16">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-cobalt-ink mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-gold-hover inline-block" aria-hidden="true" />
              WHAT WE BUILD
            </p>
            <h2 className="font-display font-extrabold text-[clamp(2rem,4.5vw,3.8rem)] leading-[1.02] tracking-[-0.03em] text-fg">
              The flagship and the automated.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed">
              Some of this is what your customers see first. Some of it runs quietly at 2:00 am so your team wakes up to booked revenue. We engineer both.
            </p>
          </div>

          {/* Sub-label: Core Pillars */}
          <div className="flex items-baseline gap-3 mb-5">
            <span className="font-mono text-sm font-semibold text-fg">the engines</span>
            <span className="text-xs text-muted">websites, ai, seo &amp; growth</span>
          </div>

          {/* Asymmetric 12-Col Bento Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
            {/* 1. TALL COBALT-MIST CARD: WEBSITES */}
            <div className="lg:col-span-5 rounded-[30px] bg-surface-blue border border-borderc p-6 sm:p-8 flex flex-col justify-between">
              <div
                aria-hidden="true"
                className="rounded-2xl bg-bg/90 border border-borderc p-6 mb-7 min-h-[230px] flex items-center justify-center relative overflow-hidden"
              >
                <div className="w-full max-w-[260px] rounded-xl bg-bg border border-borderc shadow-sm p-3.5 relative">
                  <div className="flex items-center gap-1.5 mb-3">
                    <span className="w-2 h-2 rounded-full bg-gold-hover" />
                    <span className="w-2 h-2 rounded-full bg-cobalt/50" />
                    <span className="w-2 h-2 rounded-full bg-muted/30" />
                    <span className="ml-auto h-2 w-16 rounded-full bg-surface" />
                  </div>
                  <div className="grid grid-cols-12 gap-2.5 items-center">
                    <div className="col-span-7 space-y-2">
                      <div className="h-3 w-full rounded bg-fg/85" />
                      <div className="h-2.5 w-4/5 rounded bg-muted/40" />
                      <div className="h-6 w-20 rounded-full bg-gold mt-3 flex items-center justify-center">
                        <span className="h-1.5 w-10 rounded-full bg-navy" />
                      </div>
                    </div>
                    <div className="col-span-5 h-20 rounded-lg bg-cobalt/15 border border-cobalt/30 flex flex-col justify-end p-2">
                      <div className="h-2 w-3/4 rounded bg-cobalt" />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 mt-3 pt-2.5 border-t border-borderc">
                    <div className="h-7 rounded bg-surface" />
                    <div className="h-7 rounded bg-surface" />
                    <div className="h-7 rounded bg-gold/25" />
                  </div>

                  {/* Animated Pointer Cursor */}
                  <svg
                    className="anim-cursor absolute left-10 bottom-9 w-5 h-5 text-fg drop-shadow"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M4 2l16 10-7 2-3 7L4 2z" />
                  </svg>
                </div>
              </div>

              <div>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-fg tracking-[-0.02em]">
                  Websites &amp; Web Apps
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-muted leading-relaxed">
                  Fast, conversion-engineered sites your own team can actually edit — built in Next.js, WordPress, Shopify or Webflow, designed to turn cold clicks into booked customers.
                </p>
                <p className="mt-5 font-mono text-xs text-cobalt-ink font-semibold tracking-[0.04em]">
                  custom websites + e-commerce + web apps
                </p>
              </div>
            </div>

            {/* RIGHT 7 COLUMNS: 3 BENTO CARDS */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
              {/* 2. DARK NAVY WIDE CARD: AI AUTOMATIONS */}
              <div className="sm:col-span-2 rounded-[30px] bg-navy text-white border border-sky/20 p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -bottom-16 w-64 h-64 rounded-full bg-cobalt-bright/35 blur-[70px]"
                />
                <div
                  aria-hidden="true"
                  className="md:col-span-6 rounded-2xl bg-[#0A1633] border border-sky/20 p-4 space-y-3"
                >
                  <div className="flex items-center justify-between text-[10px] font-mono text-gold">
                    <span>AI AGENT · ONLINE 24/7</span>
                    <span className="inline-flex items-center gap-1 text-gold">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold animate-ping" />
                      ACTIVE
                    </span>
                  </div>
                  <div className="rounded-xl bg-white/5 border border-white/10 px-3 py-2 text-xs text-slateb">
                    “Need a quote &amp; Thursday slot for 2pm”
                  </div>
                  <div className="rounded-xl bg-cobalt-bright/30 border border-gold/50 px-3 py-2.5 flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-white">
                      Qualified → Booked → CRM Synced
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-gold text-navy text-[10px] font-mono font-extrabold">
                      0.8s
                    </span>
                  </div>
                </div>

                <div className="md:col-span-6 relative z-10">
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-[-0.02em]">
                    AI Automations
                  </h3>
                  <p className="mt-2 text-sm text-slateb leading-relaxed">
                    24/7 AI website chatbots, instant lead qualification, appointment booking and internal workflow automations that eliminate manual admin.
                  </p>
                  <p className="mt-4 font-mono text-xs text-gold tracking-[0.04em]">
                    ai assistants + booking + workflows
                  </p>
                </div>
              </div>

              {/* 3. SOLAR-CREAM CARD: SEO SERVICES */}
              <div className="rounded-[30px] bg-surface-gold border border-borderc p-6 sm:p-7 flex flex-col justify-between">
                <div
                  aria-hidden="true"
                  className="rounded-2xl bg-bg border border-borderc p-4 mb-6 h-[150px] flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between font-mono text-[10px] text-muted">
                    <span>ORGANIC VISIBILITY</span>
                    <span className="px-2 py-0.5 rounded-full bg-cobalt text-white font-bold">
                      CWV 99/100
                    </span>
                  </div>
                  <div className="flex items-end gap-2 h-20 pt-2">
                    {[38, 48, 46, 62, 74, 86, 98].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t-md bg-cobalt/15 relative overflow-hidden h-full flex items-end"
                      >
                        <div
                          className={`anim-bar w-full rounded-t-md ${
                            i >= 5 ? 'bg-gold-hover' : 'bg-cobalt'
                          }`}
                          style={{
                            height: `${h}%`,
                            animationDelay: `${i * 0.18}s`,
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-fg tracking-[-0.02em]">
                    SEO Services
                  </h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">
                    Technical SEO, local map-pack visibility, schema markup and high-intent search pages engineered so ready-to-buy customers find you first.
                  </p>
                  <p className="mt-4 font-mono text-xs text-gold-ink font-semibold tracking-[0.04em]">
                    technical seo + local + content
                  </p>
                </div>
              </div>

              {/* 4. WEBSITE MARKETING CARD */}
              <div className="rounded-[30px] bg-surface border border-borderc p-6 sm:p-7 flex flex-col justify-between">
                <div
                  aria-hidden="true"
                  className="rounded-2xl bg-bg border border-borderc p-4 mb-6 h-[150px] flex flex-col justify-between overflow-hidden"
                >
                  <div className="flex items-center justify-between font-mono text-[10px] text-muted">
                    <span>GROWTH CAMPAIGNS</span>
                    <span className="text-cobalt-ink font-bold">CRO + ADS</span>
                  </div>
                  <div className="space-y-2">
                    <div className="anim-float rounded-lg bg-surface-blue border border-cobalt/30 px-3 py-1.5 flex items-center justify-between text-xs">
                      <span className="font-semibold text-fg">Google &amp; Meta Funnel</span>
                      <span className="font-mono text-[10px] text-cobalt-ink font-bold">LIVE</span>
                    </div>
                    <div
                      className="anim-float rounded-lg bg-surface-gold border border-gold-hover/40 px-3 py-1.5 flex items-center justify-between text-xs"
                      style={{ animationDelay: '0.9s' }}
                    >
                      <span className="font-medium text-fg">Landing Page A/B Winner</span>
                      <span className="font-mono text-[10px] text-gold-ink font-extrabold">★</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-fg tracking-[-0.02em]">
                    Website Marketing
                  </h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">
                    Dedicated landing pages, conversion rate optimisation (CRO), paid search/social funnels and automated follow-up sequences.
                  </p>
                  <p className="mt-4 font-mono text-xs text-cobalt-ink font-semibold tracking-[0.04em]">
                    paid funnels + cro + retargeting
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Sub-label: Behind the Scenes */}
          <div className="flex items-baseline gap-3 mt-14 mb-5">
            <span className="font-mono text-sm font-semibold text-fg">behind the scenes</span>
            <span className="text-xs text-muted">the systems that make Mondays effortless</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            <div className="rounded-3xl bg-surface border border-borderc p-5">
              <div
                aria-hidden="true"
                className="rounded-xl bg-bg border border-borderc h-28 p-3 mb-4 grid grid-cols-3 gap-2 relative overflow-hidden"
              >
                <div className="rounded bg-surface p-1.5 space-y-1.5">
                  <div className="anim-kanban h-4 rounded bg-gold relative z-10 shadow-sm border border-navy/20" />
                  <div className="h-3 rounded bg-muted/20" />
                </div>
                <div className="rounded bg-surface p-1.5 space-y-1.5">
                  <div className="h-3 rounded bg-muted/20" />
                </div>
                <div className="rounded bg-surface p-1.5 space-y-1.5">
                  <div className="h-3 rounded bg-muted/20" />
                  <div className="h-3 rounded bg-cobalt/30" />
                </div>
              </div>
              <h3 className="font-display font-bold text-base text-fg">CRM &amp; Lead Pipelines</h3>
              <p className="mt-1 text-xs text-muted leading-relaxed">
                Every enquiry routed, tagged and followed up automatically without messy spreadsheets.
              </p>
            </div>

            <div className="rounded-3xl bg-surface border border-borderc p-5">
              <div
                aria-hidden="true"
                className="rounded-xl bg-bg border border-borderc h-28 px-4 mb-4 flex items-center justify-between relative overflow-hidden"
              >
                <div className="w-9 h-9 rounded-lg bg-surface-blue border border-cobalt/30 flex items-center justify-center font-mono text-xs text-cobalt-ink font-bold z-10">
                  WEB
                </div>
                <div className="flex-1 h-px bg-borderc relative mx-1">
                  <span className="anim-packet absolute -top-1 left-0 w-2.5 h-2.5 rounded-full bg-gold-hover shadow-[0_0_10px_#FBBF24]" />
                </div>
                <div className="w-9 h-9 rounded-lg bg-navy border border-gold/60 flex items-center justify-center font-mono text-xs text-gold font-bold z-10">
                  AI
                </div>
              </div>
              <h3 className="font-display font-bold text-base text-fg">App Integrations</h3>
              <p className="mt-1 text-xs text-muted leading-relaxed">
                Connecting your website, calendar, payment gateway, WhatsApp, email and accounting stack.
              </p>
            </div>

            <div className="rounded-3xl bg-surface border border-borderc p-5">
              <div
                aria-hidden="true"
                className="rounded-xl bg-bg border border-borderc h-28 p-3.5 mb-4 flex flex-col justify-between"
              >
                <span className="font-mono text-[10px] text-muted">edge / vitals</span>
                <div className="flex items-baseline gap-2">
                  <span className="font-display font-extrabold text-3xl text-cobalt-ink">0.8s</span>
                  <span className="font-mono text-[10px] text-muted">LCP TARGET</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-surface overflow-hidden">
                  <div className="w-[94%] h-full bg-gradient-to-r from-cobalt to-gold-hover rounded-full" />
                </div>
              </div>
              <h3 className="font-display font-bold text-base text-fg">Speed &amp; Architecture</h3>
              <p className="mt-1 text-xs text-muted leading-relaxed">
                Sub-second load times, clean semantic markup and mobile-first UX that search engines reward.
              </p>
            </div>

            <div className="rounded-3xl bg-surface border border-borderc p-5">
              <div
                aria-hidden="true"
                className="rounded-xl bg-bg border border-borderc h-28 p-3.5 mb-4 flex flex-col justify-between"
              >
                <span className="font-mono text-[10px] text-muted">attribution / live</span>
                <div className="grid grid-cols-3 gap-1.5">
                  <div className="rounded bg-surface-blue p-2 text-center">
                    <span className="block font-mono text-[10px] text-cobalt-ink font-bold">SEO</span>
                  </div>
                  <div className="rounded bg-surface-blue p-2 text-center">
                    <span className="block font-mono text-[10px] text-cobalt-ink font-bold">ADS</span>
                  </div>
                  <div className="rounded bg-gold p-2 text-center">
                    <span className="block font-mono text-[10px] text-navy font-extrabold">ROI</span>
                  </div>
                </div>
              </div>
              <h3 className="font-display font-bold text-base text-fg">Clear Attribution</h3>
              <p className="mt-1 text-xs text-muted leading-relaxed">
                Live dashboards showing exactly which page, search keyword or campaign brought each customer.
              </p>
            </div>
          </div>

          {/* Stack Pill Row */}
          <div className="mt-10 pt-8 border-t border-borderc flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-xs text-muted mr-2">built with:</span>
            {STACK_PILLS.map((pill) => (
              <span
                key={pill}
                className="px-3.5 py-1.5 rounded-full bg-surface border border-borderc text-xs font-medium text-fg"
              >
                {pill}
              </span>
            ))}
          </div>
        </ProgressiveReveal>
      </div>
    </section>
  );
}
