import { Dispatch, RefObject, SetStateAction, useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP, DESKTOP_MOTION } from '../../../utils/gsap';

/** Pins the gallery and maps vertical scroll to horizontal track movement on desktop. */
export function useFeaturedWorkMotion(
section: RefObject<HTMLElement>,
track: RefObject<HTMLDivElement>,
progressBar: RefObject<HTMLDivElement>,
count: number,
setActive: Dispatch<SetStateAction<number>>)
{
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
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressBar.current) progressBar.current.style.transform = `scaleX(${self.progress})`;
              const idx = Math.min(count - 1, Math.floor(self.progress * count));
              setActive((prev) => prev === idx ? prev : idx);
            }
          }
        });
        stRef.current = tween.scrollTrigger ?? null;

        gsap.utils.toArray<HTMLElement>('[data-work-card]', sec).forEach((card) => {
          const tl = gsap.timeline({
            scrollTrigger: { trigger: card, containerAnimation: tween, start: 'left 95%', toggleActions: 'play none play reverse' }
          });
          tl.fromTo(
            card.querySelector('[data-work-mask]'),
            { clipPath: 'inset(0% 0% 100% 0%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'expo.inOut' }
          ).
          from(card.querySelector('[data-work-img]'), { scale: 1.35, duration: 1.4, ease: 'expo.out' }, 0).
          from(card.querySelectorAll('[data-work-title]'), { yPercent: 110, duration: 0.8, ease: 'expo.out' }, 0.5).
          from(card.querySelectorAll('[data-work-cat]'), { opacity: 0, x: -16, duration: 0.6 }, 0.75);

          const speed = Number(card.dataset.speed || 0);
          if (speed) {
            gsap.fromTo(
              card,
              { y: speed },
              { y: -speed, ease: 'none', scrollTrigger: { trigger: card, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } }
            );
          }
        });

        return () => {
          stRef.current = null;
        };
      });
    },
    { scope: section }
  );

  /** Keyboard focus: scroll the page so the focused card is in view within the pinned track. */
  const focusCard = (card: HTMLElement) => {
    const st = stRef.current;
    const sec = section.current;
    const t = track.current;
    if (!st || !sec || !t) {
      card.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
      return;
    }
    const max = Math.max(1, t.scrollWidth - sec.clientWidth);
    const ratio = Math.min(1, Math.max(0, (card.offsetLeft - 32) / max));
    window.scrollTo({ top: st.start + ratio * (st.end - st.start) });
  };

  return { focusCard };
}