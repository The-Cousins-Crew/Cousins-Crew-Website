import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { heroHighlights } from '../../../data/home';
import { SparkMark } from '../../ui/SparkMark';

export function CredibilityWidget() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const total = heroHighlights.length;
  const item = heroHighlights[index];

  useEffect(() => {
    if (paused || reduce) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % total), 6000);
    return () => window.clearInterval(id);
  }, [paused, reduce, total]);

  const go = (dir: number) => setIndex((i) => (i + dir + total) % total);

  return (
    <div
      className="flex w-full max-w-[360px] overflow-hidden rounded-[18px] border border-white/15 bg-white/10 text-white backdrop-blur-md"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      role="group"
      aria-roledescription="carousel"
      aria-label="What TCC brings">
      
      <div className="grid w-28 shrink-0 place-items-center bg-ink">
        <SparkMark className="h-10 w-10 text-brand" />
      </div>
      <div className="relative flex min-h-[132px] flex-1 flex-col p-4">
        <Link
          to={item.to}
          aria-label={`Learn more: ${item.title}`}
          className="absolute right-3 top-3 grid h-6 w-6 place-items-center rounded-full bg-white text-ink transition-transform hover:rotate-45">
          
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
        <div aria-live="polite" className="pr-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}>
              
              <p className="text-sm font-medium leading-snug">{item.title}</p>
              <p className="mt-1 text-xs leading-snug text-white/70">{item.text}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="font-mono text-[10px] tabular-nums text-white/60">
            0{index + 1} / 0{total}
          </span>
          <div className="flex gap-1">
            <button type="button" onClick={() => go(-1)} aria-label="Previous highlight" className="grid h-7 w-7 place-items-center rounded-full transition-colors hover:bg-white/15">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next highlight" className="grid h-7 w-7 place-items-center rounded-full transition-colors hover:bg-white/15">
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>);

}