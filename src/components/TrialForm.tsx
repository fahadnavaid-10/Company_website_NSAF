'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Loader2 } from 'lucide-react';

const SERVICE_OPTIONS = [
  'Website Design & Build',
  'AI Chatbot & Automations',
  'SEO Services',
  'Website Marketing & Ads',
  'Full Growth Stack',
];

export default function TrialForm() {
  const [selectedServices, setSelectedServices] = useState<string[]>([
    'AI Chatbot & Automations',
  ]);
  const [form, setForm] = useState({
    name: '',
    mobile: '',
    businessName: '',
    website: '',
    notes: '',
    companyFax: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const toggleService = (srv: string) => {
    setSelectedServices((prev) =>
      prev.includes(srv)
        ? prev.length > 1
          ? prev.filter((s) => s !== srv)
          : prev
        : [...prev, srv]
    );
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    try {
      const formspreeUrl = process.env.NEXT_PUBLIC_FORMSPREE_URL;
      const endpoint = formspreeUrl || '/api/enquiries';

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          ...form,
          trade: selectedServices.join(', '),
          services: selectedServices,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        setStatus('success');
        setForm({
          name: '',
          mobile: '',
          businessName: '',
          website: '',
          notes: '',
          companyFax: '',
        });
      } else {
        setStatus('error');
        setErrorMsg(
          data.error ||
            'Could not send your message right now. Please check your details and try again.'
        );
      }
    } catch {
      setStatus('error');
      setErrorMsg(
        'Network error while sending your message. Please try again shortly.'
      );
    }
  };

  if (status === 'success') {
    return (
      <div
        className="rounded-3xl bg-bg border-2 border-gold p-8 sm:p-10 shadow-xl"
        role="status"
        aria-live="polite"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold text-navy font-mono text-xs font-extrabold uppercase tracking-[0.12em] mb-4">
          <Check size={15} aria-hidden="true" />
          ENQUIRY RECEIVED
        </div>
        <h3 className="font-display font-bold text-2xl sm:text-3xl text-fg mb-3">
          Thanks — we’ll be in touch shortly.
        </h3>
        <p className="text-sm sm:text-base text-muted leading-relaxed mb-6 max-w-lg">
          We’ve saved your details and will review your website and growth goals before reaching out with a clear roadmap.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="min-h-[44px] px-5 rounded-full bg-surface border border-borderc text-sm font-semibold text-fg hover:bg-surface-blue transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
        >
          Send another note
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="companyFax">Leave this blank</label>
        <input
          id="companyFax"
          name="companyFax"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.companyFax}
          onChange={handleChange}
        />
      </div>

      {/* Interactive Service Selector Pills */}
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted mb-3">
          WHAT DO YOU NEED HELP WITH? (PICK ONE OR MORE)
        </p>
        <div className="flex flex-wrap gap-2">
          {SERVICE_OPTIONS.map((srv) => {
            const active = selectedServices.includes(srv);
            return (
              <button
                key={srv}
                type="button"
                aria-pressed={active}
                onClick={() => toggleService(srv)}
                className={`min-h-[44px] px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                  active
                    ? 'bg-navy text-gold border border-gold shadow-[0_8px_22px_rgba(5,11,26,0.22)]'
                    : 'bg-bg text-fg border border-borderc hover:border-cobalt'
                }`}
              >
                {active ? `★ ${srv}` : srv}
              </button>
            );
          })}
        </div>
      </div>

      {/* Input Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        <div>
          <label
            htmlFor="name"
            className="block font-mono text-[11px] uppercase tracking-[0.12em] text-muted mb-1.5"
          >
            Your Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Alex Morgan"
            className="w-full min-h-[50px] rounded-2xl bg-bg border border-borderc focus:border-cobalt px-4 py-3 text-base text-fg placeholder:text-muted/60 focus:outline-none transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="businessName"
            className="block font-mono text-[11px] uppercase tracking-[0.12em] text-muted mb-1.5"
          >
            Business &amp; Industry *
          </label>
          <input
            id="businessName"
            name="businessName"
            type="text"
            required
            autoComplete="organization"
            value={form.businessName}
            onChange={handleChange}
            placeholder="Aura Clinic / Harbour Retail / etc."
            className="w-full min-h-[50px] rounded-2xl bg-bg border border-borderc focus:border-cobalt px-4 py-3 text-base text-fg placeholder:text-muted/60 focus:outline-none transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        <div>
          <label
            htmlFor="mobile"
            className="block font-mono text-[11px] uppercase tracking-[0.12em] text-muted mb-1.5"
          >
            Phone or Mobile *
          </label>
          <input
            id="mobile"
            name="mobile"
            type="tel"
            required
            autoComplete="tel"
            value={form.mobile}
            onChange={handleChange}
            placeholder="0412 345 678"
            className="w-full min-h-[50px] rounded-2xl bg-bg border border-borderc focus:border-cobalt px-4 py-3 text-base text-fg placeholder:text-muted/60 focus:outline-none transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="website"
            className="block font-mono text-[11px] uppercase tracking-[0.12em] text-muted mb-1.5"
          >
            Current Website (or “New Site”) *
          </label>
          <input
            id="website"
            name="website"
            type="text"
            required
            value={form.website}
            onChange={handleChange}
            placeholder="yourbusiness.com.au"
            className="w-full min-h-[50px] rounded-2xl bg-bg border border-borderc focus:border-cobalt px-4 py-3 text-base text-fg placeholder:text-muted/60 focus:outline-none transition-colors"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="notes"
          className="block font-mono text-[11px] uppercase tracking-[0.12em] text-muted mb-1.5"
        >
          What’s been holding your growth back? (Optional)
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={3}
          value={form.notes}
          onChange={handleChange}
          placeholder="Tell us what you want to launch, automate or rank for..."
          className="w-full rounded-2xl bg-bg border border-borderc focus:border-cobalt px-4 py-3 text-base text-fg placeholder:text-muted/60 focus:outline-none transition-colors"
        />
      </div>

      {status === 'error' && (
        <p className="text-sm text-cobalt-ink font-semibold" role="alert">
          {errorMsg}
        </p>
      )}

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          type="submit"
          disabled={status === 'loading'}
          className="min-h-[54px] bg-gold hover:bg-gold-hover disabled:opacity-60 text-navy pl-7 pr-2.5 py-2 rounded-full text-base font-extrabold transition-all inline-flex items-center justify-center gap-4 group shadow-[0_10px_30px_rgba(251,191,36,0.35)] focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
        >
          {status === 'loading' ? (
            <>
              <Loader2 size={18} className="animate-spin" aria-hidden="true" />
              <span className="pr-4">Sending...</span>
            </>
          ) : (
            <>
              <span>Send enquiry</span>
              <span className="w-10 h-10 rounded-full bg-navy text-gold inline-flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                <ArrowRight size={17} aria-hidden="true" />
              </span>
            </>
          )}
        </button>

        <p className="text-xs text-muted">
          No hard pitch · Protected under our{' '}
          <Link
            href="/privacy"
            className="underline underline-offset-4 text-fg hover:text-cobalt-ink inline-flex items-center min-h-[44px]"
          >
            Privacy Policy
          </Link>
        </p>
      </div>
    </form>
  );
}
