'use client';

import { useEffect, useRef } from 'react';

/**
 * Lightweight canvas starfield: twinkling stars with a slow drift and an
 * occasional gold shooting star. Static single frame when reduced motion is on.
 */
export default function Starfield({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    interface Star {
      x: number;
      y: number;
      r: number;
      a: number;
      phase: number;
      speed: number;
      gold: boolean;
    }
    interface Shooter {
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
    }

    let w = 0;
    let h = 0;
    let stars: Star[] = [];
    let shooter: Shooter | null = null;
    let raf = 0;
    let t = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(160, Math.floor((w * h) / 7000));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.1 + 0.3,
        a: Math.random() * 0.5 + 0.25,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.02 + 0.006,
        gold: Math.random() < 0.08,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      t += 1;

      for (const s of stars) {
        if (!reduced) {
          s.y -= 0.04; // very slow upward drift
          if (s.y < -2) {
            s.y = h + 2;
            s.x = Math.random() * w;
          }
        }
        const alpha = reduced ? s.a : s.a + Math.sin(t * s.speed + s.phase) * 0.25;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.gold
          ? `rgba(251, 191, 36, ${Math.max(0.1, Math.min(0.9, alpha))})`
          : `rgba(214, 228, 255, ${Math.max(0.08, Math.min(0.9, alpha))})`;
        ctx.fill();
      }

      if (!reduced) {
        // Occasional gold shooting star
        if (!shooter && Math.random() < 0.004) {
          shooter = {
            x: Math.random() * w * 0.6 + w * 0.2,
            y: Math.random() * h * 0.3,
            vx: -(Math.random() * 3 + 4),
            vy: Math.random() * 1.5 + 1.5,
            life: 1,
          };
        }
        if (shooter) {
          const s = shooter;
          const grad = ctx.createLinearGradient(s.x, s.y, s.x - s.vx * 14, s.y - s.vy * 14);
          grad.addColorStop(0, `rgba(251, 191, 36, ${0.9 * s.life})`);
          grad.addColorStop(1, 'rgba(251, 191, 36, 0)');
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(s.x - s.vx * 14, s.y - s.vy * 14);
          ctx.stroke();
          s.x += s.vx;
          s.y += s.vy;
          s.life -= 0.012;
          if (s.life <= 0 || s.x < -50 || s.y > h + 50) shooter = null;
        }
        raf = requestAnimationFrame(draw);
      }
    };

    resize();
    draw();
    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 w-full h-full ${className}`}
    />
  );
}
