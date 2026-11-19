import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { gsap, useGSAP, MOTION_OK } from '../../utils/gsap';
import { SectionLabel } from '../ui/SectionLabel';
import { WordEmphasis } from '../motion/WordEmphasis';

export function StudioIntro() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top 75%', toggleActions: 'play none play reverse' } });
        tl.from('[data-label]', { y: 14, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out' }).
        from('[data-intro-divider]', { scaleX: 0, duration: 1.2, ease: 'expo.inOut' }, 0.1).
        from('[data-line-inner]', { yPercent: 118, duration: 1.1, stagger: 0.12, ease: 'expo.out' }, 0.35).
        from('[data-intro-arrow]', { x: -120, rotate: -45, duration: 1.2, ease: 'expo.out' }, 0.7).
        from('[data-intro-support]', { x: 80, opacity: 0, duration: 1, ease: 'power3.out' }, 0.6).
        from('[data-intro-link]', { y: 20, opacity: 0, duration: 0.7, ease: 'power3.out' }, 1.1);

        gsap.fromTo(
          '[data-intro-head]',
          { y: 50 },
          { y: -50, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true } }
        );
        gsap.fromTo(
          '[data-intro-support]',
          { yPercent: 20 },
          { yPercent: -20, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true } }
        );
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} data-nav-theme="dark" aria-labelledby="intro-heading" className="relative bg-ink section-space text-white">
      <SectionLabel label="Trust — Our approach" aside="Different minds. One spark." className="text-white/80" />
      <div data-intro-divider className="mt-5 h-px origin-left bg-white/15" />

      <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:items-end">
        <div data-intro-head className="lg:col-span-7">
          <h2 id="intro-heading" className="font-heading text-[clamp(2.6rem,6.2vw,6.8rem)] font-medium uppercase leading-[0.9] tracking-[-0.05em]">
            <span className="block overflow-hidden pb-[0.06em]">
              <span data-line-inner className="block">Built for brands</span>
            </span>
            <span className="block overflow-hidden pb-[0.06em]">
              <span data-line-inner className="flex items-center gap-[0.2em]">
                <span data-intro-arrow className="inline-flex text-brand">
                  <ArrowRight className="h-[0.8em] w-[0.8em]" strokeWidth={1.5} aria-hidden="true" />
                </span>
                with something
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <span data-line-inner className="block">
                to <em className="font-serif font-normal normal-case tracking-[-0.02em]">say.</em>
              </span>
            </span>
          </h2>
        </div>

        <div className="lg:col-span-5">
          <div data-intro-support>
            <WordEmphasis
              text="TCC brings design, development and creative thinking together to help teams turn ideas into useful digital experiences."
              highlight={['design', 'development', 'creative']}
              className="text-[clamp(1.25rem,2vw,1.75rem)] leading-[1.3] tracking-[-0.02em]" />
            
          </div>
          <div data-intro-link className="mt-8">
            <Link
              to="/about"
              className="group inline-flex items-center gap-3 border-b border-white/30 pb-1.5 text-sm font-medium transition-colors hover:border-brand">
              
              Meet the studio
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>);

}