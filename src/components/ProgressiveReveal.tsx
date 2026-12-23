'use client';

import { useEffect, useRef, useState, ReactNode } from 'react';

interface ProgressiveRevealProps {
  children: ReactNode;
  className?: string;
}

/**
 * Progressive-enhancement wrapper.
 * Content is ALWAYS visible by default (never stuck at opacity: 0 or translateY(105%)).
 * When the element enters the viewport and reduced motion is not requested,
 * it applies a subtle CSS lift animation.
 */
export default function ProgressiveReveal({
  children,
  className = '',
}: ProgressiveRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`pe-reveal ${entered ? 'pe-enter' : ''} ${className}`}>
      {children}
    </div>
  );
}
