import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { services } from '../../data/services';
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from '../../utils/gsap';
import { RevealText } from '../motion/RevealText';
import { ParallaxImage } from '../motion/ParallaxImage';
import { SectionLabel } from '../ui/SectionLabel';

export function Specialisms() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>('[data-sv-row]').forEach((row, i) => {
        ScrollTrigger.create({
          trigger: row,
          start: 'top 60%',
          end: 'bottom 60%',
          onToggle: (self) => self.isActive && setActive(i)
        });
      });

      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          '[data-sv-progress]',
          { scaleX: 0 },
          { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '[data-sv-list]', start: 'top 60%', end: 'bottom 60%', scrub: true } }
        );
        gsap.utils.toArray<HTMLElement>('[data-sv-row]').forEach((row) => {
          gsap.from(row.querySelectorAll('[data-sv-detail]'), {
            y: 26,
            opacity: 0,
            duration: 0.8,
            stagger: 0.08,
            delay: 0.15,
            ease: 'power3.out',
            scrollTrigger: { trigger: row, start: 'top 72%', toggleActions: 'play none play reverse' }
          });
        });
        gsap.fromTo(
          '[data-sv-panel-img]',
          { yPercent: -6 },
          { yPercent: 6, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true } }
        );
      });
    },
    { scope: ref }
  );

  const current = services[active];

  return (
    <section ref={ref} data-nav-theme="dark" aria-labelledby="specialisms-heading" className="relative bg-[#0d0d0d] section-space text-white">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <SectionLabel
              label="What we do"
              aside={<span className="font-mono tabular-nums">{current.number} / 05</span>}
              className="text-white/80" />
            
            <RevealText
              id="specialisms-heading"
              lines={['Design.', 'Development.', <em key="c" className="font-serif font-normal normal-case">Creative thinking.</em>]}
              className="mt-8 font-heading text-[clamp(2.4rem,4.6vw,4.6rem)] font-medium uppercase leading-[0.92] tracking-[-0.05em]"
              stagger={0.12} />
            
            <p className="mt-6 max-w-md text-base leading-relaxed text-white/70">
              We combine strategy, design and development so every project is planned, crafted and built by one connected crew — no hand-offs between strangers.
            </p>
            <div className="mt-8 h-px w-full bg-white/15" aria-hidden="true">
              <div data-sv-progress className="h-full origin-left bg-brand" />
            </div>

            <div className="relative mt-8 hidden aspect-[16/10] overflow-hidden rounded-[22px] bg-neutral-900 lg:block">
              <AnimatePresence initial={false}>
                <motion.div
                  key={current.slug}
                  initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
                  animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                  exit={{ opacity: 0, transition: { delay: 0.5, duration: 0.2 } }}
                  transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
                  className="absolute inset-0">
                  
                  <motion.img
                    data-sv-panel-img
                    src={current.image}
                    alt={`${current.title} — supporting visual`}
                    initial={{ scale: 1.25 }}
                    animate={{ scale: 1.08 }}
                    transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 h-full w-full object-cover" />
                  
                </motion.div>
              </AnimatePresence>
              <div className="absolute bottom-4 left-4 rounded-md bg-black/50 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white backdrop-blur">
                {current.shortTitle}
              </div>
            </div>
          </div>
        </div>

        <ol data-sv-list className="lg:col-span-7">
          {services.map((service, i) => {
            const isActive = i === active;
            return (
              <li
                key={service.slug}
                data-sv-row
                onFocus={() => setActive(i)}
                className="border-t border-white/15 py-10 last:border-b lg:flex lg:min-h-[62svh] lg:flex-col lg:justify-center lg:py-14">
                
                <div className="flex items-start gap-5 md:gap-8">
                  <span
                    className={`mt-2 font-mono text-sm tabular-nums transition-all duration-500 ${
                    isActive ? 'scale-110 text-brand' : 'text-white/30'}`
                    }>
                    
                    {service.number}
                  </span>
                  <div className="flex-1">
                    <h3
                      className={`text-[clamp(2rem,4.4vw,4.4rem)] font-medium leading-[0.95] tracking-[-0.045em] transition-colors duration-500 ${
                      isActive ? 'text-white' : 'text-white/25'}`
                      }>
                      
                      <Link to={`/services/${service.slug}`} className="hover:text-brand focus-visible:text-brand">
                        {service.title}
                      </Link>
                    </h3>
                    <p data-sv-detail className="mt-5 max-w-xl text-base leading-relaxed text-white/70">
                      {service.description}
                    </p>
                    <ParallaxImage
                      src={service.image}
                      alt={`${service.title} — supporting visual`}
                      className="mt-6 aspect-[16/10] rounded-[18px] lg:hidden"
                      speed={6} />
                    
                    <ul data-sv-detail className="mt-6 flex flex-wrap gap-2" aria-label={`${service.title} deliverables`}>
                      {service.deliverables.map((d) =>
                      <li key={d} className="rounded-md border border-white/15 px-2.5 py-1 text-xs text-white/75">
                          {d}
                        </li>
                      )}
                    </ul>
                    <div data-sv-detail className="mt-8">
                      <Link
                        to={`/services/${service.slug}`}
                        className="group inline-flex items-center gap-3 text-sm font-medium">
                        
                        <span className="grid h-10 w-14 place-items-center rounded-full border border-white/25 transition-all duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-ink group-focus-visible:bg-brand group-focus-visible:text-ink">
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" aria-hidden="true" />
                        </span>
                        Explore {service.shortTitle}
                      </Link>
                    </div>
                  </div>
                </div>
              </li>);

          })}
        </ol>
      </div>
    </section>);

}