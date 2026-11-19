import React, { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { images } from '../../data/images';
import { contactDetails, socialLinks } from '../../data/navigation';
import { gsap, useGSAP, MOTION_OK } from '../../utils/gsap';
import { ArrowButton } from '../ui/ArrowButton';
import { SectionLabel } from '../ui/SectionLabel';

export function ProjectInquiry({ copy }: {copy?: string;}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top 65%', toggleActions: 'play none play reverse' } });
        tl.from('[data-line-inner]', { yPercent: 120, duration: 1.2, stagger: 0.12, ease: 'expo.out' }).
        from('[data-cta-copy]', { y: 30, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out' }, 0.6);
        gsap.fromTo(
          '[data-cta-bg]',
          { yPercent: -12, scale: 1.1 },
          { yPercent: 12, scale: 1, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true } }
        );
        gsap.to('[data-cta-content]', {
          y: -60,
          opacity: 0.35,
          ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'center top', end: 'bottom top', scrub: true }
        });
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} data-nav-theme="dark" aria-labelledby="inquiry-heading" className="relative isolate overflow-hidden bg-ink text-white">
      <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <img data-cta-bg src={images.ctaBg} alt="" loading="lazy" className="h-full w-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-black/55" />
      </div>
      <div data-cta-content className="section-space">
        <SectionLabel label="Project inquiry" aside="Let's talk" className="text-white/80" />
        <h2 id="inquiry-heading" className="mt-12 font-heading text-[clamp(3rem,9vw,10rem)] font-medium uppercase leading-[0.86] tracking-[-0.06em]">
          <span className="block overflow-hidden pb-[0.05em]">
            <span data-line-inner className="block">Got an idea?</span>
          </span>
          <span className="block overflow-hidden pb-[0.1em] lg:pl-[16vw]">
            <span data-line-inner className="block">
              Let&apos;s make it <em className="font-serif font-normal normal-case text-brand">real.</em>
            </span>
          </span>
        </h2>
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-end">
          <p data-cta-copy className="max-w-md text-lg leading-relaxed text-white/80 lg:col-span-5">
            {copy ?? 'Tell us what you are building. We will come back with questions, a clear approach and the crew to bring it to life.'}
          </p>
          <div data-cta-copy className="flex flex-col gap-6 lg:col-span-7 lg:items-end">
            <ArrowButton to="/contact" variant="brand" className="text-base">
              Start a Project
            </ArrowButton>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/75">
              <a href={`mailto:${contactDetails.email}`} className="inline-flex items-center gap-1.5 border-b border-white/30 pb-0.5 hover:border-brand hover:text-white">
                {contactDetails.email}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              {socialLinks.slice(0, 3).map((s) =>
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="hover:text-white">
                  {s.label}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>);

}