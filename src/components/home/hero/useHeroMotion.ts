import { RefObject } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../../../utils/gsap';

/** Hero entrance timeline, scroll depth/exit and pointer-responsive layers (H01–H16). */
export function useHeroMotion(root: RefObject<HTMLElement>) {
  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add(
        {
          motion: '(prefers-reduced-motion: no-preference)',
          desktop: '(min-width: 1024px)',
          fine: '(hover: hover) and (pointer: fine)'
        },
        (ctx) => {
          const { motion, desktop, fine } = ctx.conditions as Record<string, boolean>;
          if (!motion) return;
          const q = gsap.utils.selector(el);

          // Entrance sequence
          const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
          tl.fromTo(
            q('[data-hero-mask]'),
            { clipPath: 'inset(16% 12% 16% 12% round 32px)' },
            { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 1.6, ease: 'expo.inOut' }
          ).
          from(q('[data-hero-img]'), { scale: 1.5, duration: 2.2 }, 0).
          from(q('[data-hero-line-inner]'), { yPercent: 120, duration: 1.25, stagger: 0.13 }, 0.75).
          from(q('[data-hero-word]'), { x: 70, opacity: 0, duration: 1.1, stagger: 0.1 }, 1.15).
          from(q('[data-hero-spark]'), { scale: 0, rotate: -200, duration: 1.3 }, 1.0).
          from(q('[data-hero-meta]'), { y: 22, opacity: 0, duration: 0.9, stagger: 0.07 }, 1.2).
          from(q('[data-hero-cta]'), { y: 34, opacity: 0, duration: 0.9, stagger: 0.12 }, 1.45).
          from(q('[data-hero-widget]'), { x: -60, opacity: 0, duration: 1.1 }, 1.55).
          from(q('[data-hero-card-inner]'), { y: 110, opacity: 0, rotate: 7, duration: 1.2, stagger: 0.13 }, 1.6).
          from(q('[data-hero-cap]'), { y: 18, opacity: 0, duration: 0.6, stagger: 0.06 }, 1.95);

          // Scroll depth, zoom and exit
          const st: ScrollTrigger.Vars = { trigger: el, start: 'top top', end: 'bottom top', scrub: true };
          const depth = desktop ? 1 : 0.5;
          gsap.to(q('[data-hero-depth]'), { yPercent: 16 * depth, scale: 1.18, ease: 'none', scrollTrigger: st });
          gsap.to(q('[data-hero-shade]'), { opacity: 0.7, ease: 'none', scrollTrigger: st });
          gsap.to(q('[data-hero-line="0"]'), { xPercent: -6 * depth, y: -70 * depth, ease: 'none', scrollTrigger: st });
          gsap.to(q('[data-hero-line="1"]'), { xPercent: 5 * depth, y: -110 * depth, ease: 'none', scrollTrigger: st });
          gsap.to(q('[data-hero-line="2"]'), { xPercent: 10 * depth, y: -150 * depth, ease: 'none', scrollTrigger: st });
          gsap.to(q('[data-hero-spark-wrap]'), { rotate: 240, ease: 'none', scrollTrigger: st });
          gsap.to(q('[data-hero-headline]'), { opacity: 0.1, ease: 'none', scrollTrigger: { ...st, start: '35% top' } });
          gsap.to(q('[data-hero-fore]'), { y: -90 * depth, opacity: 0, ease: 'none', scrollTrigger: { ...st, start: '20% top', end: '75% top' } });
          q('[data-hero-card]').forEach((card) => {
            const speed = Number((card as HTMLElement).dataset.speed || 80) * depth;
            gsap.to(card, { y: -speed, ease: 'none', scrollTrigger: st });
          });

          // Pointer depth
          if (desktop && fine) {
            const layers: [Element | undefined, number][] = [
            [q('[data-pointer-bg]')[0], -16],
            [q('[data-pointer-head]')[0], 10],
            [q('[data-pointer-cards]')[0], 24],
            [q('[data-pointer-widget]')[0], 14]];

            const setters = layers.
            filter((l): l is [Element, number] => Boolean(l[0])).
            map(([target, d]) => ({
              x: gsap.quickTo(target, 'x', { duration: 1, ease: 'power3.out' }),
              y: gsap.quickTo(target, 'y', { duration: 1, ease: 'power3.out' }),
              d
            }));
            const onMove = (e: PointerEvent) => {
              const rx = e.clientX / window.innerWidth - 0.5;
              const ry = e.clientY / window.innerHeight - 0.5;
              setters.forEach((s) => {
                s.x(rx * s.d);
                s.y(ry * s.d);
              });
            };
            el.addEventListener('pointermove', onMove);
            return () => el.removeEventListener('pointermove', onMove);
          }
        }
      );
    },
    { scope: root }
  );
}