'use client';

import { useState } from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import ProgressiveReveal from '@/components/ProgressiveReveal';

type Category = 'All' | 'Websites' | 'AI Automation' | 'SEO & Marketing';

interface ShowcaseItem {
  id: string;
  title: string;
  sector: string;
  category: Exclude<Category, 'All'>;
  tags: string[];
  summary: string;
  accentBg: string;
  darkMock?: boolean;
  visualType: 'clinic' | 'ecom' | 'property' | 'b2b';
}

const SHOWCASES: ShowcaseItem[] = [
  {
    id: 'clinic-system',
    title: 'Multi-Clinic Patient Booking & AI Triage',
    sector: 'Healthcare & Medical Clinics',
    category: 'AI Automation',
    tags: ['WEBSITE DESIGN', '24/7 AI BOOKING', 'LOCAL SEO'],
    summary:
      'High-trust clinic storefront paired with an instant AI receptionist that answers treatment FAQs and books appointments directly into practitioner calendars.',
    accentBg: 'bg-navy text-white',
    darkMock: true,
    visualType: 'clinic',
  },
  {
    id: 'ecom-engine',
    title: 'Direct-to-Consumer Storefront & Search Engine',
    sector: 'E-Commerce & Retail Brands',
    category: 'SEO & Marketing',
    tags: ['SHOPIFY / NEXT.JS', 'TECHNICAL SEO', 'CRO FUNNELS'],
    summary:
      'Sub-second product pages, programmatic category SEO architecture, and automated cart-recovery workflows via email, WhatsApp and AI chat.',
    accentBg: 'bg-surface-gold text-fg',
    visualType: 'ecom',
  },
  {
    id: 'property-portal',
    title: '24/7 Buyer & Appraisal Qualification Portal',
    sector: 'Real Estate & Property Groups',
    category: 'Websites',
    tags: ['WEB PLATFORM', 'CRM AUTOMATION', 'PAID FUNNELS'],
    summary:
      'Editorial listing showcase with instant AI appraisal capture that qualifies sellers at midnight and books valuation calls onto agent calendars.',
    accentBg: 'bg-surface-blue text-fg',
    visualType: 'property',
  },
  {
    id: 'service-growth',
    title: 'Omnichannel Lead Capture & Dispatch Engine',
    sector: 'Home, Commercial & Professional Services',
    category: 'AI Automation',
    tags: ['AI CHATBOT', 'GOOGLE ADS + SEO', 'CALENDAR SYNC'],
    summary:
      'Turns existing service websites into 24/7 booking machines — answering pricing and coverage questions, capturing leads, and syncing jobs automatically.',
    accentBg: 'bg-surface text-fg',
    visualType: 'b2b',
  },
];

const FILTERS: Category[] = ['All', 'Websites', 'AI Automation', 'SEO & Marketing'];

export default function WorkShowcases() {
  const [activeFilter, setActiveFilter] = useState<Category>('All');

  const visibleItems =
    activeFilter === 'All'
      ? SHOWCASES
      : SHOWCASES.filter((item) => item.category === activeFilter);

  return (
    <section id="work" className="py-20 sm:py-28 bg-bg scroll-mt-24">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12">
        <ProgressiveReveal>
          {/* Header + Filter Pills */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-cobalt-ink mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-gold-hover inline-block" aria-hidden="true" />
                SYSTEMS &amp; WORK
              </p>
              <h2 className="font-display font-extrabold text-[clamp(2rem,4.5vw,3.8rem)] leading-[1.02] tracking-[-0.03em] text-fg max-w-xl">
                Systems built across industries.
              </h2>
              <p className="mt-3 text-base sm:text-lg text-muted max-w-xl">
                Explore interactive architecture showcases of how we combine web design, AI automation, SEO and performance marketing.
              </p>
            </div>

            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filter system showcases"
            >
              {FILTERS.map((cat) => {
                const active = activeFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(cat)}
                    className={`min-h-[44px] px-4 py-2 rounded-full text-xs font-mono font-semibold tracking-[0.06em] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                      active
                        ? 'bg-cobalt text-white shadow-[0_8px_24px_rgba(29,78,216,0.34)]'
                        : 'bg-surface border border-borderc text-fg hover:bg-surface-blue'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2x2 Bento Showcase Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-7">
            {visibleItems.map((item, idx) => {
              const spanClass =
                idx % 4 === 0 || idx % 4 === 3 ? 'lg:col-span-7' : 'lg:col-span-5';

              return (
                <article
                  key={item.id}
                  className={`${spanClass} group flex flex-col justify-between`}
                >
                  {/* Visual Stage */}
                  <div
                    className={`rounded-[30px] ${item.accentBg} border border-borderc p-6 sm:p-8 min-h-[320px] sm:min-h-[350px] flex flex-col justify-between relative overflow-hidden transition-transform duration-500 ease-editorial group-hover:-translate-y-1`}
                  >
                    {/* Top Pills */}
                    <div className="flex flex-wrap items-center gap-2 relative z-10">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`px-3 py-1 rounded-full font-mono text-[10px] tracking-[0.12em] ${
                            item.darkMock
                              ? 'bg-white/10 text-gold border border-gold/30'
                              : 'bg-bg text-fg border border-borderc shadow-sm'
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Custom Animated Graphic Mockup per Card */}
                    <div aria-hidden="true" className="my-6 relative z-10">
                      {item.visualType === 'clinic' && (
                        <div className="rounded-2xl bg-[#0A1633] border border-sky/25 p-5 shadow-2xl max-w-md mx-auto">
                          <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
                            <span className="font-display font-bold text-sm text-white">
                              Aura Dental &amp; Skin Studio
                            </span>
                            <span className="px-2.5 py-0.5 rounded-full bg-gold text-navy text-[10px] font-mono font-extrabold">
                              AI TRIAGE LIVE
                            </span>
                          </div>
                          <div className="grid grid-cols-3 gap-2.5 mb-3">
                            <div className="rounded-xl bg-white/5 p-2.5">
                              <span className="block font-mono text-[9px] text-slateb">TODAY</span>
                              <span className="font-display font-bold text-lg text-white">10:30</span>
                            </div>
                            <div className="rounded-xl bg-cobalt-bright/40 border border-gold p-2.5 anim-float">
                              <span className="block font-mono text-[9px] text-gold">BOOKED</span>
                              <span className="font-display font-bold text-lg text-white">14:00</span>
                            </div>
                            <div className="rounded-xl bg-white/5 p-2.5">
                              <span className="block font-mono text-[9px] text-slateb">OPEN</span>
                              <span className="font-display font-bold text-lg text-white">16:15</span>
                            </div>
                          </div>
                          <div className="rounded-xl bg-white/5 px-3 py-2 flex items-center justify-between text-xs text-slateb">
                            <span>Instant SMS &amp; Calendar Confirmation</span>
                            <Sparkles size={14} className="text-gold" />
                          </div>
                        </div>
                      )}

                      {item.visualType === 'ecom' && (
                        <div className="w-[225px] mx-auto rounded-[28px] bg-navy text-white p-3.5 border-4 border-navy shadow-xl anim-float">
                          <div className="w-14 h-1.5 rounded-full bg-white/20 mx-auto mb-3" />
                          <div className="rounded-2xl bg-gradient-to-br from-cobalt-bright to-[#0E2457] border border-gold/40 p-4 mb-2.5">
                            <span className="font-mono text-[9px] uppercase tracking-widest text-gold font-bold">
                              ★ ORGANIC SEARCH #1
                            </span>
                            <p className="font-display font-bold text-base text-white mt-1">
                              Botanical Skincare Co.
                            </p>
                          </div>
                          <div className="rounded-xl bg-white/10 px-3 py-2 flex items-center justify-between text-[11px]">
                            <span className="text-slateb">Page Speed</span>
                            <span className="font-mono font-bold text-gold">99 / 100</span>
                          </div>
                        </div>
                      )}

                      {item.visualType === 'property' && (
                        <div className="rounded-2xl bg-bg border border-borderc p-4 shadow-md max-w-sm mx-auto">
                          <div className="flex items-center justify-between mb-3">
                            <span className="font-display font-bold text-sm text-fg">
                              Harbourline Property Group
                            </span>
                            <span className="font-mono text-[10px] text-cobalt-ink font-bold">
                              24/7 QUALIFIER
                            </span>
                          </div>
                          <div className="h-20 rounded-xl bg-gradient-to-r from-cobalt/15 via-gold/20 to-cobalt/10 border border-cobalt/25 p-3 flex items-end justify-between">
                            <div>
                              <span className="block font-mono text-[9px] text-muted">
                                NEW SELLER APPRAISAL
                              </span>
                              <span className="font-display font-bold text-sm text-fg">
                                Booked · Tue 9:00 AM
                              </span>
                            </div>
                            <span className="w-7 h-7 rounded-full bg-gold text-navy inline-flex items-center justify-center text-xs font-extrabold">
                              ✓
                            </span>
                          </div>
                        </div>
                      )}

                      {item.visualType === 'b2b' && (
                        <div className="rounded-2xl bg-bg border border-borderc p-4 shadow-md max-w-md mx-auto space-y-2.5">
                          <div className="flex items-center justify-between font-mono text-[10px] text-muted">
                            <span>OMNICHANNEL PIPELINE</span>
                            <span className="text-cobalt-ink font-bold">AUTO-SYNCED</span>
                          </div>
                          <div className="grid grid-cols-3 gap-2 text-center">
                            <div className="rounded-xl bg-surface-blue p-2.5 border border-borderc">
                              <span className="block font-mono text-[10px] text-fg font-bold">
                                SEO + ADS
                              </span>
                              <span className="text-[10px] text-muted">Traffic</span>
                            </div>
                            <div className="rounded-xl bg-navy text-white p-2.5 border border-gold/50 shadow">
                              <span className="block font-mono text-[10px] font-bold text-gold">
                                AI AGENT
                              </span>
                              <span className="text-[10px] text-slateb">Qualifies</span>
                            </div>
                            <div className="rounded-xl bg-surface-gold p-2.5 border border-borderc">
                              <span className="block font-mono text-[10px] text-fg font-bold">
                                CALENDAR
                              </span>
                              <span className="text-[10px] text-muted">Booked</span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between relative z-10">
                      <span
                        className={`font-mono text-[11px] uppercase tracking-[0.12em] font-semibold ${
                          item.darkMock ? 'text-gold' : 'text-cobalt-ink'
                        }`}
                      >
                        {item.sector}
                      </span>
                      <a
                        href="#talk"
                        aria-label={`Build a system like ${item.title}`}
                        className={`min-h-[44px] px-4 rounded-full inline-flex items-center gap-1.5 text-xs font-extrabold transition-colors ${
                          item.darkMock
                            ? 'bg-gold text-navy hover:bg-gold-hover'
                            : 'bg-navy text-white hover:bg-cobalt'
                        }`}
                      >
                        <span>Build similar</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  {/* Caption Underneath */}
                  <div className="pt-4 px-1">
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-fg tracking-[-0.02em]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-muted leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </ProgressiveReveal>
      </div>
    </section>
  );
}
