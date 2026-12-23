import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How NSAF Solutions collects, stores and protects enquiry data.',
  alternates: {
    canonical: '/privacy',
  },
};

export default function PrivacyPage() {
  return (
    <div className="bg-bg text-fg pt-32 sm:pt-40 pb-20 sm:pb-28">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-cobalt-ink font-semibold mb-3 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-gold-hover inline-block" aria-hidden="true" />
          LEGAL · PRIVACY
        </p>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl leading-[1.02] tracking-[-0.03em] text-fg mb-4">
          Privacy Policy
        </h1>
        <p className="text-xs text-muted font-mono mb-10">
          Last updated: December 2026 · NSAF Solutions
        </p>

        <div className="rounded-3xl bg-surface border border-borderc p-6 sm:p-10 space-y-8 text-sm sm:text-base text-muted leading-relaxed">
          <section>
            <h2 className="font-display font-bold text-xl text-fg mb-2">
              1. Information we collect
            </h2>
            <p>
              When you submit our project enquiry form, we collect your name, phone/mobile number, business name, website address, selected services and any optional notes you share.
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-xl text-fg mb-2">
              2. How we use your information
            </h2>
            <p>
              We use your details solely to review your request, respond to your enquiry and deliver web, AI automation, SEO or digital marketing services if we work together. We never sell your personal information to third parties.
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-xl text-fg mb-2">
              3. Client data &amp; account ownership
            </h2>
            <p>
              Your business retains full ownership of your website code, domain, analytics, ad accounts and all customer enquiries captured through systems we build for you.
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-xl text-fg mb-2">
              4. Contact &amp; deletion requests
            </h2>
            <p>
              To request access to or deletion of your enquiry details, email{' '}
              <a
                href="mailto:hello@nsafsolutions.com"
                className="underline underline-offset-4 text-fg hover:text-cobalt-ink inline-flex items-center min-h-[44px]"
              >
                hello@nsafsolutions.com
              </a>
              .
            </p>
          </section>

          <div className="pt-4 border-t border-borderc">
            <Link
              href="/"
              className="min-h-[44px] px-5 rounded-full bg-gold text-navy hover:bg-gold-hover text-sm font-extrabold inline-flex items-center gap-2 transition-colors"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              Back to home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
