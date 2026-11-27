import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { testimonials } from '../../data/home';
import { Reveal } from '../motion/Reveal';
import { SampleBadge } from '../ui/SampleBadge';
import { SectionLabel } from '../ui/SectionLabel';
import { SparkMark } from '../ui/SparkMark';

export function ClientFeedback() {
  const [[index, dir], setState] = useState<[number, number]>([0, 1]);
  const total = testimonials.length;
  const item = testimonials[index];
  const go = (d: number) => setState(([i]) => [(i + d + total) % total, d]);

  return (
    <section
      data-nav-theme="auto"
      aria-labelledby="feedback-heading"
      className="relative bg-surface section-space text-foreground"
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(1);
        if (e.key === 'ArrowLeft') go(-1);
      }}>
      
      <SectionLabel label="Client feedback" aside={<SampleBadge label="Placeholder — awaiting verified feedback" />} />
      <h2 id="feedback-heading" className="sr-only">
        Client feedback
      </h2>

      <Reveal stagger={0.12} className="mt-14 grid gap-10 lg:grid-cols-12">
        <div data-reveal-item className="lg:col-span-2">
          <SparkMark className="h-12 w-12 text-brand" />
        </div>
        <div data-reveal-item className="min-h-[260px] lg:col-span-8" aria-live="polite">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.figure
              key={item.id}
              custom={dir}
              initial={{ opacity: 0, x: dir * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -60 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
              
              <blockquote className="font-serif text-[clamp(1.6rem,5vw,3.4rem)] leading-[1.12] tracking-[-0.01em]">“{item.quote}”</blockquote>
              <figcaption className="mt-8 flex flex-col gap-2 text-sm sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-2">
                <span className="font-medium">{item.name}</span>
                <span className="text-muted-foreground">{item.company}</span>
                <span className="text-muted-foreground">Project: {item.project}</span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
        <div data-reveal-item className="flex flex-wrap items-center justify-between gap-3 sm:col-span-full lg:col-span-2 lg:flex-col lg:items-end lg:justify-between">
          <span className="font-mono text-sm tabular-nums text-muted-foreground">
            0{index + 1} / 0{total}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="grid h-12 w-12 place-items-center rounded-full border border-border transition-colors hover:border-foreground hover:bg-foreground hover:text-background">
              
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="grid h-12 w-12 place-items-center rounded-full border border-border transition-colors hover:border-foreground hover:bg-foreground hover:text-background">
              
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </Reveal>
    </section>);

}