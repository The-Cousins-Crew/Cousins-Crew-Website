import React, { ReactNode, useRef } from 'react';
import { gsap, useGSAP, MOTION_OK } from '../../utils/gsap';

type Tag = 'h1' | 'h2' | 'h3' | 'p' | 'div';

type RevealTextProps = {
  lines: ReactNode[];
  as?: Tag;
  className?: string;
  lineClassNames?: string[];
  mode?: 'scroll' | 'load';
  delay?: number;
  stagger?: number;
  start?: string;
  id?: string;
};

/** Line-by-line masked headline reveal. Reverses when scrolling back above the trigger. */
export function RevealText({
  lines,
  as = 'h2',
  className = '',
  lineClassNames = [],
  mode = 'scroll',
  delay = 0,
  stagger = 0.1,
  start = 'top 85%',
  id
}: RevealTextProps) {
  const ref = useRef<HTMLElement>(null);
  const Component = as as React.ElementType;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        if (!ref.current) return;
        const inner = ref.current.querySelectorAll('[data-line-inner]');
        gsap.from(inner, {
          yPercent: 118,
          rotate: 1.5,
          duration: 1.15,
          ease: 'expo.out',
          stagger,
          delay,
          scrollTrigger:
          mode === 'scroll' ? { trigger: ref.current, start, toggleActions: 'play none play reverse' } : undefined
        });
      });
    },
    { scope: ref }
  );

  return (
    <Component ref={ref} id={id} className={className}>
      {lines.map((line, i) =>
      <span key={i} className={`block overflow-hidden pb-[0.08em] -mb-[0.08em] ${lineClassNames[i] ?? ''}`}>
          <span data-line-inner className="block origin-bottom-left will-change-transform">
            {line}
          </span>
        </span>
      )}
    </Component>);

}