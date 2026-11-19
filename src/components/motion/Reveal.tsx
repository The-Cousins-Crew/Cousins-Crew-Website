import React, { ReactNode, useRef } from 'react';
import { gsap, useGSAP, MOTION_OK } from '../../utils/gsap';

type Direction = 'up' | 'down' | 'left' | 'right' | 'fade' | 'scale';

type RevealProps = {
  children: ReactNode;
  direction?: Direction;
  delay?: number;
  stagger?: number;
  start?: string;
  className?: string;
  once?: boolean;
  as?: 'div' | 'section' | 'ul' | 'ol' | 'li' | 'footer' | 'aside';
};

const offsets: Record<Direction, gsap.TweenVars> = {
  up: { y: 48 },
  down: { y: -32 },
  left: { x: -64 },
  right: { x: 64 },
  fade: {},
  scale: { scale: 0.92 }
};

/** Scroll-triggered entrance. Children marked data-reveal-item are staggered when `stagger` is set. */
export function Reveal({
  children,
  direction = 'up',
  delay = 0,
  stagger,
  start = 'top 86%',
  className = '',
  once = false,
  as = 'div'
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const Component = as as React.ElementType;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const el = ref.current;
        if (!el) return;
        const items = stagger ? el.querySelectorAll('[data-reveal-item]') : null;
        const targets = items && items.length ? items : el;
        gsap.from(targets, {
          ...offsets[direction],
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          delay,
          stagger: stagger ?? 0,
          scrollTrigger: { trigger: el, start, toggleActions: once ? 'play none none none' : 'play none play reverse' }
        });
      });
    },
    { scope: ref }
  );

  return (
    <Component ref={ref} className={className}>
      {children}
    </Component>);

}