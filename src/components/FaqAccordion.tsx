'use client';

import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';

const faqs = [
  {
    id: 'industries',
    q: 'What types of businesses do you work with?',
    a: 'We partner with ambitious businesses across every industry — healthcare clinics, e-commerce brands, real estate groups, hospitality, SaaS startups, professional services and local home/commercial operators.',
  },
  {
    id: 'existing-site',
    q: 'Can you add AI automations or SEO to our existing website, or do we need a rebuild?',
    a: 'Either works. We can plug our 24/7 AI chatbots, booking flows, technical SEO and marketing funnels straight into your current WordPress, Shopify, Webflow or custom site — or design and engineer a brand-new flagship website from scratch.',
  },
  {
    id: 'timeline',
    q: 'How quickly do things go live?',
    a: 'AI chatbot & booking integrations typically go live within 48 hours to 5 days. Full custom websites, SEO architectures and marketing funnels usually launch in 2 to 4 weeks depending on scope.',
  },
  {
    id: 'ownership',
    q: 'Who owns the website, data, ad accounts and AI workflows?',
    a: 'You do — 100%. Every line of code, domain, analytics property, CRM record, ad account and customer enquiry belongs to your business.',
  },
  {
    id: 'contracts',
    q: 'Do you lock clients into long contracts?',
    a: 'Never. We earn your stay month after month through measurable engineering and marketing output rather than trapping you in a 12-month retainer.',
  },
];

export default function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(faqs[0].id);

  return (
    <div className="divide-y divide-borderc border-y border-borderc">
      {faqs.map((faq) => {
        const isOpen = openId === faq.id;
        const panelId = `faq-panel-${faq.id}`;
        const buttonId = `faq-btn-${faq.id}`;

        return (
          <div key={faq.id} className="py-2">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : faq.id)}
                className="w-full min-h-[56px] py-4 flex items-center justify-between gap-6 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt rounded-xl px-2"
              >
                <span className="font-display font-bold text-lg sm:text-xl text-fg group-hover:text-cobalt-ink transition-colors">
                  {faq.q}
                </span>
                <span
                  className={`w-8 h-8 rounded-full inline-flex items-center justify-center flex-shrink-0 transition-colors ${
                    isOpen
                      ? 'bg-gold text-navy'
                      : 'bg-surface border border-borderc text-fg group-hover:border-cobalt'
                  }`}
                >
                  {isOpen ? (
                    <Minus size={16} aria-hidden="true" />
                  ) : (
                    <Plus size={16} aria-hidden="true" />
                  )}
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="pb-5 px-2 pr-8 text-sm sm:text-base text-muted leading-relaxed max-w-2xl"
            >
              {faq.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}
