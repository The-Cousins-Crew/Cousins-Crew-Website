import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { trustItems } from '../../data/home';
import { gsap, useGSAP, MOTION_OK } from '../../utils/gsap';
import { SparkMark } from '../ui/SparkMark';

export function TrustStrip() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top 92%', toggleActions: 'play none play reverse' } });
        tl.from('[data-trust-line]', { scaleX: 0, transformOrigin: 'left', duration: 1.1, ease: 'expo.inOut' }).
        from('[data-trust-intro]', { y: 24, opacity: 0, duration: 0.8, ease: 'power3.out' }, 0.2).
        from('[data-trust-item]', { y: 20, opacity: 0, duration: 0.6, stagger: 0.05, ease: 'power3.out' }, 0.35);
      });
    },
    { scope: ref }
  );

  const renderItems = (hidden: boolean) =>
  trustItems.map((item) =>
  <li
    key={`${item.label}-${hidden ? 'b' : 'a'}`}
    data-trust-item={hidden ? undefined : true}
    aria-hidden={hidden || undefined}
    className={`flex shrink-0 items-center ${hidden ? 'motion-reduce:hidden' : ''}`}>
    
        <Link
      to={item.to}
      tabIndex={hidden ? -1 : undefined}
      className="group flex items-center gap-3 px-6 py-2 text-xl font-medium tracking-[-0.03em] text-white/45 transition-colors duration-300 hover:text-white focus-visible:text-white md:text-2xl">
      
          <SparkMark className="h-3.5 w-3.5 text-white/25 transition-all duration-500 group-hover:rotate-90 group-hover:text-brand group-focus-visible:text-brand" />
          {item.label}
        </Link>
      </li>
  );

  return (
    <section ref={ref} data-nav-theme="dark" aria-label="Capabilities" className="relative bg-ink section-space text-white">
      <div data-trust-line className="h-px bg-white/15" />
      <div className="grid items-center gap-6 lg:grid-cols-12">
        <div data-trust-intro className="lg:col-span-3">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/55">
            <span className="text-brand">/</span> Capabilities
          </p>
          <p className="mt-2 max-w-xs text-sm leading-snug text-white/80">
            Five disciplines, one crew. Approved client and partner logos will appear here with permission.
          </p>
        </div>
        <div className="group/marquee marquee-mask relative overflow-hidden lg:col-span-9">
          <ul className="flex w-max animate-marquee group-hover/marquee:[animation-play-state:paused] group-focus-within/marquee:[animation-play-state:paused] motion-reduce:w-full motion-reduce:flex-wrap">
            {renderItems(false)}
            {renderItems(true)}
          </ul>
        </div>
      </div>
    </section>);

}