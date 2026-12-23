'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { Menu, X, ArrowRight, Sun, Moon } from 'lucide-react';
import NsafLogo from '@/components/NsafLogo';

const navLinks = [
  { href: '/#switchboard', label: 'Switchboard', num: '01' },
  { href: '/#work', label: 'Work', num: '02' },
  { href: '/#services', label: 'Services', num: '03' },
  { href: '/#live-ai', label: 'Live AI', num: '04' },
  { href: '/#faq', label: 'FAQ', num: '05' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleTheme = () => {
    setDarkMode((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      return next;
    });
  };

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    requestAnimationFrame(() => {
      toggleBtnRef.current?.focus();
    });
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';

    const drawer = drawerRef.current;
    const focusableSelector =
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

    const firstFocusable = drawer?.querySelector<HTMLElement>(focusableSelector);
    firstFocusable?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeMenu();
        return;
      }

      if (e.key === 'Tab' && drawer) {
        const focusables = Array.from(
          drawer.querySelectorAll<HTMLElement>(focusableSelector)
        ).filter((el) => el.offsetParent !== null);

        const loop = toggleBtnRef.current
          ? [toggleBtnRef.current, ...focusables]
          : focusables;

        if (loop.length === 0) return;

        const first = loop[0];
        const last = loop[loop.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen, closeMenu]);

  return (
    <>
      <header className="fixed top-4 sm:top-5 left-0 right-0 z-50 px-4 sm:px-8 pointer-events-none">
        <nav
          aria-label="Primary"
          className={`pointer-events-auto mx-auto transition-all duration-500 ease-editorial flex items-center justify-between gap-3 ${
            scrolled
              ? 'max-w-[980px] bg-navy/95 backdrop-blur-md border border-sky/25 rounded-full px-4 sm:px-6 py-2 shadow-[0_18px_50px_rgba(5,11,26,0.5)]'
              : 'max-w-[1320px] bg-navy/80 backdrop-blur-sm border border-white/10 rounded-full px-4 sm:px-7 py-2.5'
          }`}
        >
          {/* Brand */}
          <Link
            href="/"
            aria-label="NSAF Solutions — Home"
            className="inline-flex items-center min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-full px-1 whitespace-nowrap"
          >
            <NsafLogo theme="dark" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1.5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="min-h-[44px] min-w-[44px] px-3.5 inline-flex items-center justify-center text-sm font-medium text-slateb hover:text-gold transition-colors rounded-full whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Controls: Theme Toggle + Solar Gold Pill CTA */}
          <div className="hidden lg:flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
              className="min-h-[44px] px-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 inline-flex items-center gap-2 text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <span
                className={`w-6 h-6 rounded-full inline-flex items-center justify-center transition-colors ${
                  !darkMode ? 'bg-gold text-navy' : 'text-slateb'
                }`}
              >
                <Sun size={13} aria-hidden="true" />
              </span>
              <span
                className={`w-6 h-6 rounded-full inline-flex items-center justify-center transition-colors ${
                  darkMode ? 'bg-cobalt-bright text-white' : 'text-slateb'
                }`}
              >
                <Moon size={13} aria-hidden="true" />
              </span>
            </button>

            <Link
              href="/#talk"
              className="bg-gold hover:bg-gold-hover text-navy min-h-[44px] pl-5 pr-2 py-1.5 rounded-full text-sm font-extrabold transition-all inline-flex items-center gap-3 whitespace-nowrap group focus:outline-none focus-visible:ring-2 focus-visible:ring-white shadow-[0_0_24px_rgba(251,191,36,0.35)]"
            >
              <span>Book chat</span>
              <span className="w-8 h-8 rounded-full bg-navy text-gold inline-flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                <ArrowRight size={15} aria-hidden="true" />
              </span>
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-1.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
              className="min-w-[44px] min-h-[44px] rounded-full bg-white/10 text-gold inline-flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              {darkMode ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
            </button>

            <button
              ref={toggleBtnRef}
              type="button"
              className="min-w-[44px] min-h-[44px] rounded-full bg-gold text-navy inline-flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              onClick={() => (menuOpen ? closeMenu() : setMenuOpen(true))}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
            >
              {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Full-Screen Celestial Navy Mobile Navigation Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          ref={drawerRef}
          className="fixed inset-0 z-40 lg:hidden bg-navy text-white pt-28 pb-10 px-6 flex flex-col justify-between overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-gold mb-6">
              ★ NSAF SOLUTIONS · DIRECTORY
            </p>
            <div className="divide-y divide-white/10 border-y border-white/10">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-4 min-h-[56px] flex items-baseline justify-between text-white hover:text-gold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <span className="font-display text-3xl font-bold tracking-[-0.02em]">
                    {link.label}
                  </span>
                  <span className="font-mono text-xs tracking-[0.12em] text-sky">
                    /{link.num}
                  </span>
                </Link>
              ))}
              <Link
                href="/privacy"
                onClick={() => setMenuOpen(false)}
                className="py-4 min-h-[56px] flex items-baseline justify-between text-slateb hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <span className="font-display text-2xl font-semibold tracking-[-0.02em]">
                  Privacy Policy
                </span>
                <span className="font-mono text-xs tracking-[0.12em] text-sky">/06</span>
              </Link>
            </div>
          </div>

          <div className="pt-8 space-y-4">
            <Link
              href="/#talk"
              onClick={() => setMenuOpen(false)}
              className="w-full bg-gold text-navy min-h-[52px] py-3.5 px-6 rounded-full text-base font-extrabold flex items-center justify-center gap-3 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Start your project</span>
              <span className="w-7 h-7 rounded-full bg-navy text-gold inline-flex items-center justify-center">
                <ArrowRight size={15} aria-hidden="true" />
              </span>
            </Link>
            <p className="font-mono text-xs text-slateb text-center">
              Websites · AI Automations · SEO ·{' '}
              <a
                href="tel:+61400000000"
                className="whitespace-nowrap underline underline-offset-4 hover:text-gold inline-flex items-center min-h-[44px]"
              >
                0400&nbsp;000&nbsp;000
              </a>
            </p>
          </div>
        </div>
      )}
    </>
  );
}
