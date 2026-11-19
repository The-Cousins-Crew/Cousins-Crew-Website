import React, { useRef } from 'react';
import { gsap, useGSAP } from '../../utils/gsap';

type StatCounterProps = {value: number;label: string;text: string;index: number;};

export function StatCounter({ value, label, text, index }: StatCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduce || !num.current) return;
      const counter = { v: 0 };
      const tl = gsap.timeline({
        delay: index * 0.15,
        scrollTrigger: { trigger: ref.current, start: 'top 85%', toggleActions: 'play none play reverse' }
      });
      tl.from('[data-stat-line]', { scaleX: 0, duration: 1, ease: 'expo.inOut' }).
      to(
        counter,
        {
          v: value,
          duration: 1.4,
          ease: 'power3.out',
          onUpdate: () => {
            if (num.current) num.current.textContent = String(Math.round(counter.v)).padStart(2, '0');
          }
        },
        0.2
      ).
      from('[data-stat-dot]', { scale: 0, duration: 0.5, ease: 'back.out(3)' }, 0.6).
      from('[data-stat-text]', { y: 16, opacity: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out' }, 0.5);
    },
    { scope: ref }
  );

  return (
    <div ref={ref}>
      <div data-stat-line className="h-px origin-left bg-border" />
      <div className="mt-6 flex items-start gap-2">
        <span ref={num} className="font-heading text-6xl font-medium tabular-nums tracking-[-0.05em] md:text-7xl">
          {String(value).padStart(2, '0')}
        </span>
        <span data-stat-dot className="mt-3 h-2 w-2 rounded-full bg-brand" aria-hidden="true" />
      </div>
      <p data-stat-text className="mt-3 text-sm font-medium">
        {label}
      </p>
      <p data-stat-text className="mt-1 text-sm text-muted-foreground">
        {text}
      </p>
    </div>);

}