'use client';

import { useState } from 'react';
import { Zap, Globe, Bot, Search, Megaphone, CheckCircle2 } from 'lucide-react';
import ProgressiveReveal from '@/components/ProgressiveReveal';

interface EngineModule {
  id: string;
  code: string;
  title: string;
  withoutUs: string;
  withUs: string;
  metricTag: string;
  icon: typeof Globe;
}

const MODULES: EngineModule[] = [
  {
    id: 'web',
    code: 'ENGINE 01',
    title: 'High-Speed Website & CRO',
    withoutUs: 'Slow template pages where visitors browse and bounce without enquiring.',
    withUs: 'Sub-second custom architecture engineered around clear conversion journeys.',
    metricTag: '0.8s LCP · Mobile-First CRO',
    icon: Globe,
  },
  {
    id: 'ai',
    code: 'ENGINE 02',
    title: '24/7 AI Chat & Booking Agent',
    withoutUs: 'After-hours & weekend leads go cold in an unread inbox overnight.',
    withUs: 'Instant AI replies qualify buyers, answer FAQs and lock bookings into your calendar.',
    metricTag: 'Instant Reply · Calendar + CRM Sync',
    icon: Bot,
  },
  {
    id: 'seo',
    code: 'ENGINE 03',
    title: 'Technical & Local SEO',
    withoutUs: 'Invisible on high-intent Google searches while competitors take top spots.',
    withUs: 'Clean schema markup, local map-pack authority and search-intent landing pages.',
    metricTag: 'Schema + Map Pack + Content Engine',
    icon: Search,
  },
  {
    id: 'ads',
    code: 'ENGINE 04',
    title: 'Website & Performance Marketing',
    withoutUs: 'Ad spend dumped onto generic homepages with no clear ROI attribution.',
    withUs: 'Dedicated paid funnels, A/B testing and automated SMS/email follow-up flows.',
    metricTag: 'Google & Meta Funnels · Live ROI',
    icon: Megaphone,
  },
];

export default function GrowthSwitchboard() {
  const [enabled, setEnabled] = useState<Record<string, boolean>>({
    web: true,
    ai: true,
    seo: false,
    ads: false,
  });

  const toggleModule = (id: string) => {
    setEnabled((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const activateAll = () => {
    setEnabled({ web: true, ai: true, seo: true, ads: true });
  };

  const activeCount = Object.values(enabled).filter(Boolean).length;

  return (
    <section id="switchboard" className="py-20 sm:py-28 bg-bg scroll-mt-24">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12">
        <ProgressiveReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-cobalt-ink mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-gold-hover inline-block" aria-hidden="true" />
                INTERACTIVE GROWTH SWITCHBOARD
              </p>
              <h2 className="font-display font-extrabold text-[clamp(2rem,4.5vw,3.8rem)] leading-[1.02] tracking-[-0.03em] text-fg">
                Flip on the engines your business is missing.
              </h2>
              <p className="mt-3 text-base sm:text-lg text-muted max-w-2xl">
                Most agencies only sell one piece of the puzzle. Toggle each NSAF module below to see how your website, AI, SEO and marketing compound when wired together.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-cobalt-ink font-semibold">
                {activeCount} / 4 ENGINES ON
              </span>
              {activeCount < 4 && (
                <button
                  type="button"
                  onClick={activateAll}
                  className="min-h-[44px] px-5 rounded-full bg-gold hover:bg-gold-hover text-navy text-xs font-extrabold inline-flex items-center gap-2 shadow-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
                >
                  <Zap size={14} aria-hidden="true" />
                  Activate Full Stack
                </button>
              )}
            </div>
          </div>

          {/* Blueprint Grid Console */}
          <div className="blueprint-grid rounded-[30px] sm:rounded-[36px] bg-surface border border-borderc p-5 sm:p-9">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              {MODULES.map((mod) => {
                const isOn = !!enabled[mod.id];
                const Icon = mod.icon;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    role="switch"
                    aria-checked={isOn}
                    onClick={() => toggleModule(mod.id)}
                    className={`text-left rounded-3xl p-6 sm:p-7 min-h-[215px] flex flex-col justify-between transition-all duration-500 ease-editorial focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                      isOn
                        ? 'bg-navy text-white border-2 border-gold shadow-[0_18px_45px_rgba(5,11,26,0.28)] scale-[1.01]'
                        : 'bg-bg text-fg border border-borderc hover:border-cobalt/50 hover:-translate-y-0.5'
                    }`}
                  >
                    {/* Top Row: Module Badge + Visual Toggle Switch */}
                    <div className="flex items-center justify-between gap-4 w-full">
                      <div className="inline-flex items-center gap-2.5">
                        <span
                          className={`w-9 h-9 rounded-xl inline-flex items-center justify-center ${
                            isOn
                              ? 'bg-cobalt-bright text-gold'
                              : 'bg-surface-blue text-cobalt-deep'
                          }`}
                        >
                          <Icon size={18} aria-hidden="true" />
                        </span>
                        <span
                          className={`font-mono text-xs tracking-[0.12em] ${
                            isOn ? 'text-gold' : 'text-muted'
                          }`}
                        >
                          {mod.code}
                        </span>
                      </div>

                      {/* Pill Switch */}
                      <span
                        className={`px-3 py-1 rounded-full font-mono text-[10px] font-bold uppercase tracking-[0.12em] inline-flex items-center gap-1.5 ${
                          isOn
                            ? 'bg-gold text-navy'
                            : 'bg-surface text-muted border border-borderc'
                        }`}
                      >
                        {isOn ? '● NSAF ON' : '○ MANUAL / OFF'}
                      </span>
                    </div>

                    {/* Title & State Description */}
                    <div className="my-4">
                      <h3 className="font-display font-bold text-xl sm:text-2xl tracking-[-0.02em]">
                        {mod.title}
                      </h3>
                      <p
                        className={`mt-2 text-sm leading-relaxed ${
                          isOn ? 'text-slateb' : 'text-muted'
                        }`}
                      >
                        {isOn ? mod.withUs : mod.withoutUs}
                      </p>
                    </div>

                    {/* Bottom Status Line */}
                    <div className="flex items-center justify-between pt-3 border-t border-current/10 font-mono text-[11px]">
                      <span className={isOn ? 'text-sky' : 'text-muted'}>
                        {isOn ? mod.metricTag : 'Tap to activate engine →'}
                      </span>
                      {isOn && (
                        <CheckCircle2 size={16} className="text-gold flex-shrink-0" aria-hidden="true" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Live Compounding Status Bar */}
            <div className="mt-6 rounded-2xl bg-navy text-white border border-sky/25 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-gold animate-pulse flex-shrink-0" />
                <p className="text-xs sm:text-sm text-slateb">
                  <strong className="text-white font-bold">
                    {activeCount === 4
                      ? 'Full NSAF Growth Loop Active:'
                      : `${activeCount} of 4 Engines Active:`}
                  </strong>{' '}
                  {activeCount === 4
                    ? 'Search & ad traffic lands on sub-second pages and converts 24/7 via AI into your CRM.'
                    : 'Turn on all 4 switches to connect traffic, conversion, 24/7 AI booking and attribution.'}
                </p>
              </div>
              <a
                href="#talk"
                className="min-h-[44px] px-5 rounded-full bg-cobalt-bright hover:bg-cobalt text-white font-mono text-xs font-semibold inline-flex items-center justify-center whitespace-nowrap transition-colors"
              >
                Deploy selected stack →
              </a>
            </div>
          </div>
        </ProgressiveReveal>
      </div>
    </section>
  );
}
