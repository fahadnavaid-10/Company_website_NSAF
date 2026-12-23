'use client';

import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';

export default function StickyMobileCta() {
  const [hiddenForForm, setHiddenForForm] = useState(false);

  useEffect(() => {
    const target = document.getElementById('talk');
    if (!target || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        setHiddenForForm(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.15 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  if (hiddenForForm) return null;

  return (
    <div className="fixed bottom-3 left-3 right-3 z-30 lg:hidden">
      <a
        href="#talk"
        className="w-full bg-gold text-navy min-h-[52px] pl-6 pr-2.5 py-2 rounded-full text-sm font-extrabold flex items-center justify-between shadow-[0_14px_38px_rgba(5,11,26,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <span>Book strategy chat</span>
        <span className="w-9 h-9 rounded-full bg-navy text-gold inline-flex items-center justify-center">
          <ArrowRight size={16} aria-hidden="true" />
        </span>
      </a>
    </div>
  );
}
