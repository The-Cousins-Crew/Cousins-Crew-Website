import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { CrewGrid } from '../crew/CrewGrid';
import { RevealText } from '../motion/RevealText';
import { SectionLabel } from '../ui/SectionLabel';

export function MeetTheCrew() {
  return (
    <section data-nav-theme="auto" aria-labelledby="crew-heading" className="relative overflow-hidden bg-background section-space text-foreground">
      <SectionLabel label="Meet the crew" aside="Different minds" />
      <div className="mt-10 flex flex-wrap items-end justify-between gap-6">
        <RevealText
          id="crew-heading"
          lines={['The people', <span key="b">behind the <em className="font-serif font-normal normal-case">spark.</em></span>]}
          className="font-heading text-[clamp(2.4rem,5.4vw,5.6rem)] font-medium uppercase leading-[0.92] tracking-[-0.05em]" />
        
        <Link to="/about" className="group inline-flex items-center gap-2 border-b border-foreground/30 pb-1 text-sm font-medium hover:border-foreground">
          About the studio
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      </div>
      <div className="mt-14">
        <CrewGrid />
      </div>
    </section>);

}