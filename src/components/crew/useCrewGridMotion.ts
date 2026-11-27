import { RefObject, useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP, DESKTOP_MOTION } from '../../utils/gsap';

/** Pins the crew row and maps vertical scroll to horizontal movement on desktop. */
export function useCrewGridMotion(section: RefObject<HTMLElement>, track: RefObject<HTMLDivElement>, _count: number) {
  const stRef = useRef<ScrollTrigger | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(DESKTOP_MOTION, () => {
        const sec = section.current;
        const t = track.current;
        if (!sec || !t) return;
        const distance = () => Math.max(0, t.scrollWidth - sec.clientWidth);

        const tween = gsap.to(t, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: sec,
            start: 'top top',
            end: () => `+=${Math.max(distance(), window.innerHeight * 0.8)}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true
          }
        });
        stRef.current = tween.scrollTrigger ?? null;

        return () => {
          stRef.current = null;
        };
      });
    },
    { scope: section }
  );

  return { stRef };
}