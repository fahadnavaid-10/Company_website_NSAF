import SolarCobaltHero from '@/components/SolarCobaltHero';
import GrowthSwitchboard from '@/components/GrowthSwitchboard';
import ServicesBento from '@/components/ServicesBento';
import LiveAiShowcase from '@/components/LiveAiShowcase';
import WorkShowcases from '@/components/WorkShowcases';
import FaqAccordion from '@/components/FaqAccordion';
import TrialForm from '@/components/TrialForm';
import ProgressiveReveal from '@/components/ProgressiveReveal';

const PROCESS_PRINCIPLES = [
  {
    num: '01 / 04',
    title: 'Talk straight to the builders',
    desc: 'No account-manager telephone game. You work directly with the engineers and strategists designing your website, AI workflows and SEO.',
  },
  {
    num: '02 / 04',
    title: 'Rapid 48-hour to multi-week launches',
    desc: 'Quick-win AI agents and booking widgets ship in days; full flagship websites and search architectures launch in focused weekly sprints.',
  },
  {
    num: '03 / 04',
    title: 'You keep all the keys',
    desc: 'Your domain, repository, CRM, ad accounts and analytics stay in your name from day one. Zero hostage tactics.',
  },
  {
    num: '04 / 04',
    title: 'Looked after long after launch',
    desc: 'Websites, search rankings and AI prompts compound when tuned monthly. We monitor speed, conversions and workflows continuously.',
  },
];

export default function HomePage() {
  return (
    <div className="bg-bg text-fg">
      {/* 1. CELESTIAL COBALT & SOLAR GOLD HERO + TELEMETRY RADAR + INDUSTRY TICKER */}
      <SolarCobaltHero />

      {/* 2. INTERACTIVE 4-ENGINE GROWTH SWITCHBOARD */}
      <GrowthSwitchboard />

      {/* 3. SYSTEMS & WORK SHOWCASE BENTO */}
      <WorkShowcases />

      {/* 4. WHAT WE BUILD — ANIMATED BENTO GRAPHICS (WEBSITES, AI, SEO, MARKETING) */}
      <ServicesBento />

      {/* 5. MULTI-INDUSTRY INTERACTIVE AI ENGINE DEMO */}
      <LiveAiShowcase />

      {/* 6. OPERATING PRINCIPLES */}
      <section className="py-20 sm:py-28 bg-bg">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12">
          <ProgressiveReveal>
            <div className="max-w-2xl mb-12">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-cobalt-ink mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-gold-hover inline-block" aria-hidden="true" />
                HOW WE OPERATE
              </p>
              <h2 className="font-display font-extrabold text-[clamp(2rem,4.5vw,3.6rem)] leading-[1.02] tracking-[-0.03em] text-fg">
                Engineered for clarity and long-term compounding.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {PROCESS_PRINCIPLES.map((step) => (
                <div
                  key={step.num}
                  className="rounded-3xl bg-surface border border-borderc p-6 sm:p-7 flex flex-col justify-between hover:border-cobalt/50 transition-colors"
                >
                  <span className="font-mono text-xs text-cobalt-ink font-bold tracking-[0.12em]">
                    {step.num}
                  </span>
                  <div className="mt-8">
                    <h3 className="font-display font-bold text-xl text-fg mb-2.5">
                      {step.title}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </ProgressiveReveal>
        </div>
      </section>

      {/* 7. FAQ */}
      <section id="faq" className="py-20 sm:py-24 bg-bg scroll-mt-24">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-cobalt-ink mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-gold-hover inline-block" aria-hidden="true" />
                STRAIGHT ANSWERS
              </p>
              <h2 className="font-display font-extrabold text-[clamp(1.9rem,4vw,3.2rem)] leading-[1.04] tracking-[-0.03em] text-fg">
                Questions people ask first.
              </h2>
            </div>

            <div className="lg:col-span-8">
              <FaqAccordion />
            </div>
          </div>
        </div>
      </section>

      {/* 8. COBALT-MIST INTERACTIVE ENQUIRY BUILDER (#talk) */}
      <section id="talk" className="px-2.5 sm:px-4 py-12 sm:py-16 bg-bg scroll-mt-24">
        <div className="max-w-[1320px] mx-auto rounded-[30px] sm:rounded-[38px] bg-surface-blue border border-borderc p-6 sm:p-12 lg:p-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-cobalt-ink font-semibold flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-gold-hover inline-block" aria-hidden="true" />
                START YOUR PROJECT
              </p>
              <h2 className="font-display font-extrabold text-[clamp(2rem,4.4vw,3.5rem)] leading-[1.02] tracking-[-0.03em] text-fg">
                Tell us what you want to build, rank or automate.
              </h2>
              <p className="text-base text-muted leading-relaxed">
                Whether you need a brand-new website, a 24/7 AI booking agent on your current site, technical SEO or a full digital marketing engine — pick your modules and send a quick note.
              </p>
              <div className="pt-2 font-mono text-xs text-muted space-y-1.5">
                <p>★ Replies within 24 hours</p>
                <p>★ Direct chat with the builders — zero pushy sales pitch</p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <TrialForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
