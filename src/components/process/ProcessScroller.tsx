import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { processStages } from '../../data/process';
import { gsap, ScrollTrigger, useGSAP, DESKTOP_MOTION, MOTION_OK } from '../../utils/gsap';
import { RevealText } from '../motion/RevealText';
import { SectionLabel } from '../ui/SectionLabel';

export function ProcessScroller() {
  const root = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);
  const total = processStages.length;
  const stage = processStages[active];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(DESKTOP_MOTION, () => {
        const st = ScrollTrigger.create({
          trigger: pin.current,
          start: 'top top',
          end: () => `+=${window.innerHeight * 2.4}`,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
            const idx = Math.min(total - 1, Math.floor(self.progress * total));
            setActive((p) => p === idx ? p : idx);
          }
        });
        stRef.current = st;
        return () => {
          stRef.current = null;
        };
      });
      mm.add(MOTION_OK, () => {
        gsap.from('[data-process-head]', {
          y: 30,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: root.current, start: 'top 80%', toggleActions: 'play none play reverse' }
        });
      });
    },
    { scope: root }
  );

  const goTo = (i: number) => {
    const st = stRef.current;
    if (st) window.scrollTo({ top: st.start + (i + 0.5) / total * (st.end - st.start), behavior: 'smooth' });else
    setActive(i);
  };

  return (
    <section ref={root} data-nav-theme="auto" aria-labelledby="process-heading" className="relative bg-surface text-foreground">
      <div ref={pin} className="section-space lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center">
        <div data-process-head>
          <SectionLabel label="Interactive process" aside={<span className="font-mono tabular-nums">Stage {stage.number} / 05</span>} />
        </div>
        <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
          <RevealText
            id="process-heading"
            lines={['How an idea', <span key="b">becomes <em className="font-serif font-normal normal-case">real.</em></span>]}
            className="font-heading text-[clamp(2.4rem,5vw,5.2rem)] font-medium uppercase leading-[0.92] tracking-[-0.05em]" />
          
          <div className="hidden w-full max-w-md lg:block" aria-hidden="true">
            <div className="flex gap-1.5">
              {processStages.map((s, i) =>
              <span key={s.number} className={`h-1 flex-1 rounded-full transition-colors duration-500 ${i <= active ? 'bg-brand' : 'bg-border'}`} />
              )}
            </div>
            <div className="mt-2 h-px bg-border">
              <div ref={bar} className="h-full origin-left scale-x-0 bg-foreground" />
            </div>
          </div>
        </div>

        {/* Desktop: pinned, scroll-driven stage panel */}
        <div className="mt-12 hidden gap-10 lg:grid lg:grid-cols-12">
          <ol className="col-span-4 flex flex-col" aria-label="Process stages">
            {processStages.map((s, i) =>
            <li key={s.number}>
                <button
                type="button"
                onClick={() => goTo(i)}
                aria-current={i === active ? 'step' : undefined}
                className="group flex w-full items-baseline gap-4 border-t border-border py-3 text-left">
                
                  <span className={`font-mono text-xs transition-colors ${i === active ? 'text-brand-deep dark:text-brand' : 'text-muted-foreground'}`}>{s.number}</span>
                  <span
                  className={`text-[clamp(1.6rem,2.6vw,2.6rem)] font-medium tracking-[-0.04em] transition-all duration-500 ${
                  i === active ? 'translate-x-2 text-foreground' : 'text-foreground/25 group-hover:text-foreground/60'}`
                  }>
                  
                    {s.title}
                  </span>
                </button>
              </li>
            )}
          </ol>

          <div className="col-span-4" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div
                key={stage.number}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
                
                <p className="text-xl font-medium leading-snug tracking-[-0.02em]">{stage.summary}</p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{stage.description}</p>
                <div className="mt-6 grid grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">Activities</h3>
                    <ul className="mt-3 space-y-1.5 text-sm">
                      {stage.activities.map((a) =>
                      <li key={a}>{a}</li>
                      )}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">Deliverables</h3>
                    <ul className="mt-3 space-y-1.5 text-sm">
                      {stage.deliverables.map((d) =>
                      <li key={d} className="flex items-center gap-2">
                          <span className="h-1 w-1 rounded-full bg-brand" aria-hidden="true" />
                          {d}
                        </li>
                      )}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="relative col-span-4 aspect-[4/5] max-h-[38svh] overflow-hidden rounded-[22px] bg-neutral-900 xl:max-h-[52svh]">
            <AnimatePresence initial={false}>
              <motion.img
                key={stage.number}
                src={stage.image}
                alt={`${stage.title} stage`}
                initial={{ clipPath: 'inset(0% 0% 100% 0%)', scale: 1.2 }}
                animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
                exit={{ opacity: 0, transition: { delay: 0.5 } }}
                transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
                className="absolute inset-0 h-full w-full object-cover" />
              
            </AnimatePresence>
            <span className="absolute left-4 top-4 font-heading text-6xl font-medium tracking-[-0.05em] text-white mix-blend-difference">{stage.number}</span>
          </div>
        </div>

        {/* Mobile & tablet: simple vertical sequence */}
        <ol className="mt-12 flex flex-col gap-10 lg:hidden">
          {processStages.map((s) =>
          <li key={s.number} className="border-t border-border pt-6">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-brand-deep dark:text-brand">{s.number}</span>
                <h3 className="text-3xl font-medium tracking-[-0.04em]">{s.title}</h3>
              </div>
              <p className="mt-3 text-base text-muted-foreground">{s.description}</p>
              <img src={s.image} alt="" loading="lazy" className="mt-5 aspect-[16/10] w-full rounded-[18px] object-cover" />
              <p className="mt-4 text-sm">
                <span className="font-medium">Deliverables: </span>
                <span className="text-muted-foreground">{s.deliverables.join(', ')}</span>
              </p>
            </li>
          )}
        </ol>
      </div>
    </section>);

}