'use client';

import { useEffect, useRef, useState } from 'react';
import { CalendarCheck, Pause, Play, RotateCcw, Zap } from 'lucide-react';

interface ChatStep {
  id: number;
  sender: 'customer' | 'bot';
  time: string;
  text: string;
}

interface IndustryDemo {
  id: string;
  label: string;
  assistantTitle: string;
  bookedNote: string;
  pipelineAction: string;
  messages: ChatStep[];
}

const DEMOS: IndustryDemo[] = [
  {
    id: 'clinic',
    label: 'Healthcare & Clinics',
    assistantTitle: 'Clinic AI Receptionist · 10:18 pm',
    bookedNote: 'Thu 2:00 pm · Initial Consultation · Calendar + SMS Synced',
    pipelineAction: 'Patient intake form + reminder SMS queued automatically',
    messages: [
      {
        id: 1,
        sender: 'customer',
        time: '10:18 pm',
        text: 'Hi, do you have any appointments free this Thursday afternoon for a consultation?',
      },
      {
        id: 2,
        sender: 'bot',
        time: '10:18 pm',
        text: 'Yes! Dr. Patel has 2:00 pm or 3:45 pm open this Thursday. Would you like me to reserve one for you?',
      },
      {
        id: 3,
        sender: 'customer',
        time: '10:19 pm',
        text: '2:00 pm works great — Maya Chen, 0412 345 678.',
      },
      {
        id: 4,
        sender: 'bot',
        time: '10:19 pm',
        text: 'All booked for Thursday at 2:00 pm, Maya. Confirmation and digital intake link have been sent via SMS.',
      },
    ],
  },
  {
    id: 'ecommerce',
    label: 'E-Commerce & Retail',
    assistantTitle: 'Storefront AI Concierge · 11:04 pm',
    bookedNote: 'Bundle recommended · Checkout completed · CRM Tagged',
    pipelineAction: 'VIP tag applied in Shopify + Klaviyo post-purchase flow triggered',
    messages: [
      {
        id: 1,
        sender: 'customer',
        time: '11:04 pm',
        text: 'Which ergonomic desk setup bundle fits a 140cm home office nook, and how fast is shipping?',
      },
      {
        id: 2,
        sender: 'bot',
        time: '11:04 pm',
        text: 'Our Compact Studio 120cm Bundle fits cleanly with 20cm clearance. Express dispatch leaves tomorrow morning (1–2 business days).',
      },
      {
        id: 3,
        sender: 'customer',
        time: '11:05 pm',
        text: 'Awesome, does it include the dual monitor arm?',
      },
      {
        id: 4,
        sender: 'bot',
        time: '11:05 pm',
        text: 'Yes, the dual arm is included. I’ve pre-loaded the Compact Studio Bundle cart link with free express shipping below!',
      },
    ],
  },
  {
    id: 'realestate',
    label: 'Real Estate & Property',
    assistantTitle: 'Property AI Advisor · 8:52 pm',
    bookedNote: 'Sat 10:30 am · Seller Appraisal · Assigned to Senior Agent',
    pipelineAction: 'Suburb comparable report generated + HubSpot deal created',
    messages: [
      {
        id: 1,
        sender: 'customer',
        time: '8:52 pm',
        text: 'We’re thinking of selling our 3-bedroom townhouse next quarter. Can we arrange an appraisal?',
      },
      {
        id: 2,
        sender: 'bot',
        time: '8:52 pm',
        text: 'We’d love to help. Our senior valuer has Saturday 10:30 am or Monday 5:00 pm open. Which suits you best?',
      },
      {
        id: 3,
        sender: 'customer',
        time: '8:53 pm',
        text: 'Saturday 10:30 am — Liam Brooks, 0421 987 654.',
      },
      {
        id: 4,
        sender: 'bot',
        time: '8:53 pm',
        text: 'Confirmed for Saturday at 10:30 am, Liam. Your agent already has your notes and recent street sales ready.',
      },
    ],
  },
  {
    id: 'services',
    label: 'Home & Commercial Services',
    assistantTitle: '24/7 Service Booking Agent · 9:42 pm',
    bookedNote: 'Tomorrow 7:30 am · On-Site Callout · Dispatched to Calendar',
    pipelineAction: 'Job card created + technician morning calendar updated',
    messages: [
      {
        id: 1,
        sender: 'customer',
        time: '9:42 pm',
        text: 'Our commercial air-con unit stopped cooling. Do you cover the metro area tomorrow morning?',
      },
      {
        id: 2,
        sender: 'bot',
        time: '9:42 pm',
        text: 'Yes, our licensed technicians cover the full metro area. Tomorrow’s first priority window is 7:30 am–9:30 am.',
      },
      {
        id: 3,
        sender: 'customer',
        time: '9:43 pm',
        text: 'Lock in 7:30 am please — Sam Taylor, 0412 345 678.',
      },
      {
        id: 4,
        sender: 'bot',
        time: '9:43 pm',
        text: 'Locked in for 7:30 am–9:30 am tomorrow, Sam. Your technician details and SMS confirmation are sent.',
      },
    ],
  },
];

export default function LiveAiShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const demo = DEMOS[activeIdx];
  const [visibleCount, setVisibleCount] = useState<number>(demo.messages.length);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [runKey, setRunKey] = useState<number>(0);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const startTimer = window.setTimeout(() => {
      setVisibleCount(1);
      setIsPlaying(true);
      setRunKey((k) => k + 1);
    }, 800);

    return () => window.clearTimeout(startTimer);
  }, []);

  useEffect(() => {
    if (!isPlaying) return;

    if (visibleCount >= demo.messages.length) {
      const resetTimer = window.setTimeout(() => {
        setVisibleCount(1);
        setRunKey((k) => k + 1);
      }, 4600);
      return () => window.clearTimeout(resetTimer);
    }

    const nextMsg = demo.messages[visibleCount];
    const delay = nextMsg?.sender === 'bot' ? 1350 : 1700;

    const timer = window.setTimeout(() => {
      setVisibleCount((prev) => Math.min(prev + 1, demo.messages.length));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [isPlaying, visibleCount, demo.messages]);

  // Smooth scroll inside the fixed-height chat container ONLY (zero page layout shift)
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    if (visibleCount <= 1) {
      el.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  }, [visibleCount, runKey, activeIdx]);

  const selectIndustry = (idx: number) => {
    setActiveIdx(idx);
    setVisibleCount(1);
    setIsPlaying(true);
    setRunKey((k) => k + 1);
  };

  const handleReplay = () => {
    setVisibleCount(1);
    setIsPlaying(true);
    setRunKey((k) => k + 1);
  };

  const booked = visibleCount >= demo.messages.length;
  const nextIsBot = isPlaying && !booked && demo.messages[visibleCount]?.sender === 'bot';

  return (
    <section id="live-ai" className="px-2.5 sm:px-4 py-10 bg-bg scroll-mt-24">
      <div
        className="max-w-[1340px] mx-auto rounded-[30px] sm:rounded-[38px] bg-navy text-white border border-sky/20 p-6 sm:p-12 lg:p-14 relative overflow-hidden"
        style={{
          backgroundImage:
            'radial-gradient(circle at 82% 18%, rgba(29, 78, 216, 0.48) 0%, rgba(5, 11, 26, 0) 60%)',
        }}
      >
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left 5 Cols: Industry Switcher & Explanation */}
          <div className="lg:col-span-5 space-y-6">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-gold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-gold inline-block" aria-hidden="true" />
              INTERACTIVE AI ENGINE
            </p>

            <h2 className="font-display font-extrabold text-[clamp(1.9rem,4vw,3.3rem)] leading-[1.04] tracking-[-0.03em] text-white">
              Never miss another customer while you sleep.
            </h2>

            <p className="text-sm sm:text-base text-slateb leading-relaxed">
              Switch industries below to watch how our custom AI agents answer real questions, qualify intent, book calendars and sync your CRM — 24/7 on any website.
            </p>

            {/* Industry Tabs */}
            <div className="flex flex-wrap gap-2 pt-2" role="tablist" aria-label="Choose industry AI demo">
              {DEMOS.map((item, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => selectIndustry(idx)}
                    className={`min-h-[44px] px-4 py-2 rounded-full text-xs font-mono font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                      active
                        ? 'bg-gold text-navy shadow-[0_0_24px_rgba(251,191,36,0.45)]'
                        : 'bg-white/5 hover:bg-white/10 text-slateb border border-white/10'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Live Automation Trigger Pill */}
            <div className="rounded-2xl bg-white/5 border border-sky/20 p-4 flex items-start gap-3">
              <Zap size={18} className="text-gold mt-0.5 flex-shrink-0" aria-hidden="true" />
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-gold">
                  BACKGROUND WORKFLOW
                </p>
                <p className="text-xs sm:text-sm text-white/90 mt-1">
                  {demo.pipelineAction}
                </p>
              </div>
            </div>
          </div>

          {/* Right 7 Cols: Fixed-Height Animated Chat Window (Zero Layout Shift) */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-[#071128] border border-sky/25 overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.6)]">
              {/* Top Bar */}
              <div className="px-5 py-3.5 border-b border-white/10 flex items-center justify-between gap-3 bg-[#0B193A]">
                <div className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-gold" aria-hidden="true" />
                  <span className="font-mono text-xs text-white font-medium">
                    {demo.assistantTitle}
                  </span>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    aria-label={isPlaying ? 'Pause AI demo' : 'Play AI demo'}
                    className="min-w-[44px] min-h-[44px] rounded-full inline-flex items-center justify-center text-slateb hover:text-gold hover:bg-white/5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    {isPlaying ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
                  </button>
                  <button
                    type="button"
                    onClick={handleReplay}
                    aria-label="Replay AI demo"
                    className="min-w-[44px] min-h-[44px] rounded-full inline-flex items-center justify-center text-slateb hover:text-gold hover:bg-white/5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    <RotateCcw size={16} aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Locked Fixed-Height Scroll Container */}
              <div
                ref={scrollRef}
                className="p-5 h-[380px] sm:h-[400px] overflow-y-auto flex flex-col justify-start gap-3.5 scroll-smooth"
              >
                {demo.messages.slice(0, visibleCount).map((msg) => {
                  const isCustomer = msg.sender === 'customer';
                  return (
                    <div
                      key={`${activeIdx}-${runKey}-${msg.id}`}
                      className={`chat-msg-in flex flex-col flex-shrink-0 ${
                        isCustomer ? 'items-end' : 'items-start'
                      }`}
                    >
                      <div
                        className={`max-w-[86%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                          isCustomer
                            ? 'bg-white text-navy font-medium rounded-br-sm'
                            : 'bg-cobalt-bright/30 text-white border border-sky/35 rounded-bl-sm'
                        }`}
                      >
                        {msg.text}
                      </div>
                      <span className="mt-1 font-mono text-[10px] text-slateb tabular-nums">
                        {isCustomer ? 'Visitor' : 'NSAF AI Agent'} · {msg.time}
                      </span>
                    </div>
                  );
                })}

                {nextIsBot && (
                  <div
                    key={`typing-${activeIdx}-${runKey}-${visibleCount}`}
                    className="chat-msg-in flex items-start flex-shrink-0"
                    aria-hidden="true"
                  >
                    <div className="bg-cobalt-bright/30 border border-sky/35 rounded-2xl px-4 py-3 inline-flex items-center gap-1.5">
                      <span className="typing-dot w-1.5 h-1.5 rounded-full bg-gold" />
                      <span
                        className="typing-dot w-1.5 h-1.5 rounded-full bg-gold"
                        style={{ animationDelay: '0.18s' }}
                      />
                      <span
                        className="typing-dot w-1.5 h-1.5 rounded-full bg-gold"
                        style={{ animationDelay: '0.36s' }}
                      />
                    </div>
                  </div>
                )}

                {booked && (
                  <div
                    key={`booked-${activeIdx}-${runKey}`}
                    className="chat-msg-in mt-1 p-3.5 rounded-2xl bg-gold/15 border border-gold/45 flex items-center gap-3 text-sm text-white flex-shrink-0"
                  >
                    <CalendarCheck size={19} className="text-gold flex-shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-gold">Action Completed Automatically</p>
                      <p className="font-mono text-[11px] text-white/90">{demo.bookedNote}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
