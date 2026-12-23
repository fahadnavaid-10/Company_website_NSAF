'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUp, Check, Copy } from 'lucide-react';
import NsafLogo from '@/components/NsafLogo';

const buildLinks = [
  { href: '/#services', label: 'Websites & Web Apps' },
  { href: '/#services', label: 'AI Automations & Chatbots' },
  { href: '/#services', label: 'SEO Services' },
  { href: '/#services', label: 'Website Marketing & CRO' },
];

const aroundLinks = [
  { href: '/#switchboard', label: 'Growth Switchboard' },
  { href: '/#work', label: 'Systems & Work' },
  { href: '/#live-ai', label: 'Interactive AI Demo' },
  { href: '/#faq', label: 'FAQ' },
  { href: '/privacy', label: 'Privacy Policy' },
];

const CONTACT_EMAIL = 'hello@nsafsolutions.com';

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored silently
    }
  };

  return (
    <footer className="p-2.5 sm:p-4 bg-bg">
      <div
        className="relative rounded-[28px] sm:rounded-[36px] bg-navy text-white overflow-hidden border border-sky/20 pt-14 sm:pt-20 pb-24 lg:pb-10"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 100%, rgba(29, 78, 216, 0.52) 0%, rgba(5, 11, 26, 0) 65%)',
        }}
      >
        {/* Solar Gold & Cobalt Top Light Beam */}
        <div
          aria-hidden="true"
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[82%] h-1.5 rounded-b-full bg-gradient-to-r from-transparent via-gold to-transparent shadow-[0_6px_30px_rgba(251,191,36,0.8)]"
        />

        <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-white/10">
            {/* Brand + Email Copy Pill */}
            <div className="md:col-span-5 space-y-5">
              <Link
                href="/"
                aria-label="NSAF Solutions — Home"
                className="inline-flex items-center min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-xl"
              >
                <NsafLogo theme="dark" />
              </Link>

              <p className="text-slateb text-sm leading-relaxed max-w-sm">
                Full-stack websites, 24/7 AI automations, SEO services and performance marketing — engineered under one roof and looked after long-term.
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="min-h-[44px] px-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 font-mono text-xs text-white inline-flex items-center transition-colors"
                >
                  {CONTACT_EMAIL}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy contact email address"
                  className="min-h-[44px] px-4 rounded-full bg-gold hover:bg-gold-hover text-navy font-mono text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  {copied ? (
                    <>
                      <Check size={13} aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy size={13} aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Column 2: What We Build */}
            <div className="md:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-gold mb-3">
                what we build
              </p>
              <ul className="space-y-1">
                {buildLinks.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="min-h-[44px] inline-flex items-center text-sm text-slateb hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Directory */}
            <div className="md:col-span-3">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-gold mb-3">
                directory
              </p>
              <ul className="space-y-1">
                {aroundLinks.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="min-h-[44px] inline-flex items-center text-sm text-slateb hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Giant Editorial Wordmark with Solar Gold Squared A² & F² */}
          <div className="relative pt-14 pb-10 text-center overflow-hidden select-none">
            <p
              aria-hidden="true"
              className="relative z-10 font-display font-extrabold text-[clamp(2.4rem,10vw,7.4rem)] leading-none tracking-[0.06em] text-white inline-flex items-baseline justify-center pt-5"
            >
              <span>N</span>
              <span>S</span>
              <span className="relative inline-block">
                A
                <span className="font-mono text-[0.3em] font-bold text-gold absolute -top-[0.72em] left-1/2 -translate-x-1/2">
                  2
                </span>
              </span>
              <span className="relative inline-block">
                F
                <span className="font-mono text-[0.3em] font-bold text-gold absolute -top-[0.72em] left-1/2 -translate-x-1/2">
                  2
                </span>
              </span>
              <span className="ml-4 font-light text-sky/55 text-[0.52em] tracking-[0.14em] hidden sm:inline">
                SOLUTIONS
              </span>
            </p>
          </div>

          {/* Bottom Bar */}
          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slateb">
            <p>© {new Date().getFullYear()} NSAF Solutions. All rights reserved.</p>

            <a
              href="#main-content"
              className="min-h-[44px] px-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 font-mono text-xs text-gold inline-flex items-center gap-2 transition-colors"
            >
              Back to the top
              <ArrowUp size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
