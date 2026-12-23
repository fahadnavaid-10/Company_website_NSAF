'use client';

import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import Starfield from '@/components/Starfield';

const WORDS = ['websites', 'AI agents', 'SEO', 'ad funnels'];

const INDUSTRIES = [
  'Healthcare & Clinics',
  'E-Commerce & Retail',
  'Real Estate & Property',
  'Professional Services',
  'SaaS & Tech Startups',
  'Hospitality & Dining',
  'Home & Commercial Services',
  'Finance & Advisory',
  'Fitness & Wellness',
  'Construction & Architecture',
  'Education & Coaching',
  'Logistics & Supply Chain',
];

export default function SolarCobaltHero() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => setIdx((i) => (i + 1) % WORDS.length), 2600);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="p-2.5 sm:p-4 bg-bg">
      {/* Inset space stage */}
      <div className="relative rounded-[28px] sm:rounded-[38px] bg-navy text-white overflow-hidden min-h-[92vh] flex flex-col border border-sky/15">
        {/* Deep cobalt nebula */}
        <div
          aria-hidden="true"
          className="anim-aura pointer-events-none absolute left-1/2 top-[8%] -translate-x-1/2 w-[900px] max-w-[140%] h-[560px] rounded-full blur-[120px] opacity-60"
          style={{
            background:
              'radial-gradient(circle, rgba(29,78,216,0.75) 0%, rgba(37,99,235,0.25) 45%, transparent 72%)',
          }}
        />

        <Starfield />

        {/* Centered minimal copy */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-5 sm:px-10 pt-32 sm:pt-36 pb-40 sm:pb-48">
          <h1 className="font-display font-extrabold text-[clamp(2.6rem,7.4vw,6.4rem)] leading-[1.02] tracking-[-0.04em] max-w-[14ch]">
            <span className="hero-in block" style={{ animationDelay: '0.05s' }}>
              We build
            </span>
            <span className="hero-in block" style={{ animationDelay: '0.18s' }}>
              <span className="relative inline-block">
                <span className="rotator text-gold" aria-live="polite">
                  {WORDS.map((word, i) => (
                    <span key={word} data-active={i === idx ? 'true' : 'false'} aria-hidden={i !== idx}>
                      {word}
                    </span>
                  ))}
                </span>
                <span
                  aria-hidden="true"
                  className="gold-underline absolute left-0 right-0 -bottom-[0.06em] h-[0.07em] rounded-full bg-gold/80 shadow-[0_0_18px_rgba(251,191,36,0.8)]"
                />
              </span>
            </span>
            <span className="hero-in block" style={{ animationDelay: '0.31s' }}>
              that never sleep.
            </span>
          </h1>

          <p
            className="hero-in mt-7 sm:mt-8 text-base sm:text-lg text-slateb max-w-xl leading-relaxed"
            style={{ animationDelay: '0.5s' }}
          >
            Websites, AI automation, SEO and marketing — designed, built and looked after by one small team.
          </p>

          <div
            className="hero-in mt-9 sm:mt-10 flex flex-col sm:flex-row items-center gap-4 sm:gap-6"
            style={{ animationDelay: '0.65s' }}
          >
            <a
              href="#talk"
              className="bg-white hover:bg-gold text-navy min-h-[54px] pl-7 pr-2.5 py-2 rounded-full text-base font-bold transition-colors duration-300 inline-flex items-center gap-4 group focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <span>Start a project</span>
              <span className="w-10 h-10 rounded-full bg-cobalt text-white group-hover:bg-navy group-hover:text-gold inline-flex items-center justify-center transition-colors duration-300">
                <ArrowRight size={18} aria-hidden="true" className="group-hover:translate-x-0.5 transition-transform" />
              </span>
            </a>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-slateb">
              Reply within 24 hours
            </span>
          </div>
        </div>

        {/* Cobalt horizon with gold rim + drifting satellite */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[150px] sm:h-[200px] overflow-hidden">
          <div
            className="absolute left-1/2 -translate-x-1/2 top-6 w-[180%] sm:w-[140%] h-[400px] rounded-[100%] blur-[24px]"
            style={{
              background:
                'radial-gradient(ellipse at 50% 0%, rgba(37,99,235,0.85) 0%, rgba(29,78,216,0.25) 30%, transparent 62%)',
            }}
          />
          <div className="absolute left-1/2 -translate-x-1/2 top-[54px] sm:top-[70px] w-[180%] sm:w-[140%] h-[500px] rounded-[100%] bg-[#030712] border-t border-gold/70 shadow-[0_-10px_40px_rgba(37,99,235,0.6)]" />
          <div className="absolute left-1/2 top-[42px] sm:top-[56px]">
            <span className="horizon-dot block w-2.5 h-2.5 rounded-full bg-gold shadow-[0_0_14px_4px_rgba(251,191,36,0.85)]" />
          </div>
        </div>
      </div>

      {/* Industry ticker */}
      <div className="max-w-[1360px] mx-auto pt-6 pb-2 overflow-hidden">
        <div className="relative overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
          <div className="marquee-track gap-3">
            {[...INDUSTRIES, ...INDUSTRIES].map((sector, i) => (
              <span
                key={`${sector}-${i}`}
                className="px-4 py-2 rounded-full bg-surface border border-borderc text-xs sm:text-sm font-semibold text-fg whitespace-nowrap inline-flex items-center gap-2"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-gold-hover" aria-hidden="true" />
                {sector}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
