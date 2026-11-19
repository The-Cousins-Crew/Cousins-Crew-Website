import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { projects } from '../../../data/projects';
import { WorkCard } from './WorkCard';
import { useFeaturedWorkMotion } from './useFeaturedWorkMotion';

const featured = [projects[0], projects[1], projects[2], projects[4], projects[6]];

const layouts = [
{ width: 'w-[84vw] sm:w-[46vw] lg:w-[27vw]', height: 'aspect-[4/5] lg:aspect-auto lg:h-[42svh] xl:h-[54svh]', offset: 'lg:mt-0', speed: 0 },
{ width: 'w-[84vw] sm:w-[46vw] lg:w-[23vw]', height: 'aspect-[4/5] lg:aspect-auto lg:h-[38svh] xl:h-[50svh]', offset: 'lg:mt-[6svh] xl:mt-[14svh]', speed: 30 },
{ width: 'w-[84vw] sm:w-[46vw] lg:w-[21vw]', height: 'aspect-[4/5] lg:aspect-auto lg:h-[36svh] xl:h-[46svh]', offset: 'lg:mt-[2svh] xl:mt-[4svh]', speed: -24 },
{ width: 'w-[84vw] sm:w-[46vw] lg:w-[30vw]', height: 'aspect-[4/5] sm:aspect-[4/3] lg:aspect-auto lg:h-[34svh] xl:h-[42svh]', offset: 'lg:mt-[8svh] xl:mt-[18svh]', speed: 36 },
{ width: 'w-[84vw] sm:w-[46vw] lg:w-[24vw]', height: 'aspect-[4/5] lg:aspect-auto lg:h-[44svh] xl:h-[56svh]', offset: 'lg:mt-[1svh] xl:mt-[2svh]', speed: -18 }];


export function FeaturedWork() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { focusCard } = useFeaturedWorkMotion(section, track, bar, featured.length, setActive);

  const onNativeScroll = () => {
    const t = track.current;
    if (!t || window.innerWidth >= 1024) return;
    const max = t.scrollWidth - t.clientWidth;
    const progress = max > 0 ? t.scrollLeft / max : 0;
    if (bar.current) bar.current.style.transform = `scaleX(${progress})`;
    setActive(Math.min(featured.length - 1, Math.round(progress * (featured.length - 1))));
  };

  return (
    <section
      ref={section}
      data-nav-theme="dark"
      aria-labelledby="work-heading"
      className="relative overflow-hidden bg-ink section-space text-white lg:flex lg:min-h-[100svh] lg:flex-col">
      
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/55">
            <span className="text-brand">/</span> Featured work — sample case studies
          </p>
          <h2 id="work-heading" className="sr-only">
            Featured work
          </h2>
        </div>
        <div className="flex items-center gap-4" aria-live="polite">
          <span className="font-mono text-xs tabular-nums text-white/70">
            {String(active + 1).padStart(2, '0')} / {String(featured.length).padStart(2, '0')}
          </span>
          <span className="hidden max-w-[14rem] truncate text-sm text-white md:block">{featured[active].title}</span>
          <div className="h-px w-28 overflow-hidden bg-white/15">
            <div ref={bar} className="h-full origin-left scale-x-0 bg-brand" />
          </div>
        </div>
      </div>

      <p className="mt-8 text-[clamp(1.7rem,6vw,2.4rem)] font-medium uppercase leading-[0.95] tracking-[-0.04em] text-white/35 lg:hidden">
        Startups, studios &amp; growing brands
      </p>

      <div
        ref={track}
        onScroll={onNativeScroll}
        className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 lg:mt-auto lg:snap-none lg:items-start lg:gap-8 lg:overflow-visible lg:pb-2">
        
        <div className="hidden shrink-0 flex-col justify-between gap-8 lg:flex lg:h-[62svh] lg:w-[16vw] xl:h-[70svh] xl:w-[18vw]">
          <div>
            <span className="grid h-10 w-14 place-items-center rounded-full border border-brand text-brand">
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
            <p className="mt-6 text-3xl font-medium uppercase leading-[0.95] tracking-[-0.04em] text-white/25 lg:text-[2.6vw]">
              Startups,
              <br />
              studios &amp;
              <br />
              growing brands
            </p>
          </div>
          <Link to={`/projects/${projects[3].slug}`} className="group relative block w-40 overflow-hidden rounded-[18px] lg:w-[12vw]">
            <img src={projects[3].image} alt="" loading="lazy" className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <span className="absolute inset-x-3 bottom-3 text-[11px] leading-tight text-white">
              {projects[3].title}
              <span className="block text-white/70">{projects[3].categoryLabel}</span>
            </span>
          </Link>
        </div>

        {featured.map((project, i) =>
        <WorkCard key={project.slug} project={project} index={i} layout={layouts[i]} onFocusCard={focusCard} />
        )}

        <Link
          to="/projects"
          className="group flex w-[84vw] shrink-0 snap-start flex-col justify-between rounded-[24px] border border-white/15 p-6 transition-colors hover:border-brand sm:w-[46vw] lg:mt-[6svh] lg:h-[42svh] lg:w-[20vw] xl:mt-[8svh] xl:h-[50svh] xl:w-[22vw]">
          
          <span className="text-[11px] uppercase tracking-[0.2em] text-white/55">All projects</span>
          <span>
            <span className="block text-4xl font-medium leading-[0.95] tracking-[-0.04em] lg:text-[3vw]">
              See the
              <br />
              <em className="font-serif font-normal">full</em> archive
            </span>
            <span className="mt-6 grid h-14 w-14 place-items-center rounded-full bg-brand text-ink transition-transform duration-500 group-hover:rotate-45">
              <ArrowUpRight className="h-6 w-6" aria-hidden="true" />
            </span>
          </span>
        </Link>
        <div className="w-1 shrink-0 lg:w-8" aria-hidden="true" />
      </div>
    </section>);

}