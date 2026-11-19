import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Project } from '../../../types/content';
import { gsap } from '../../../utils/gsap';

type WorkCardProps = {
  project: Project;
  index: number;
  layout: {width: string;height: string;offset: string;speed: number;};
  onFocusCard: (el: HTMLElement) => void;
};

export function WorkCard({ project, index, layout, onFocusCard }: WorkCardProps) {
  const focal = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || !focal.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    gsap.to(focal.current, {
      x: -((e.clientX - r.left) / r.width - 0.5) * 20,
      y: -((e.clientY - r.top) / r.height - 0.5) * 20,
      duration: 0.8,
      ease: 'power3.out'
    });
  };
  const onLeave = () => focal.current && gsap.to(focal.current, { x: 0, y: 0, duration: 0.9, ease: 'power3.out' });

  return (
    <article data-work-card data-speed={layout.speed} className={`shrink-0 snap-start ${layout.width} ${layout.offset}`}>
      <Link
        to={`/projects/${project.slug}`}
        onFocus={(e) => onFocusCard(e.currentTarget.closest('[data-work-card]') as HTMLElement)}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className="group block rounded-[24px] focus-visible:outline-offset-4"
        aria-label={`${project.title} — ${project.categoryLabel}. View case study`}>
        
        <div data-work-mask className={`relative overflow-hidden rounded-[24px] bg-neutral-900 ${layout.height}`}>
          <div className="absolute inset-0 transition-transform duration-[900ms] ease-out group-hover:scale-[1.06] group-focus-visible:scale-[1.06]">
            <div ref={focal} className="absolute inset-0 scale-[1.06]">
              <img data-work-img src={project.image} alt="" loading="lazy" className="h-full w-full object-cover" />
            </div>
          </div>
          <div className="absolute inset-0 bg-black/25 transition-colors duration-500 group-hover:bg-black/10" />
          <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5">
            <span className="rounded-full border border-white/30 bg-black/20 px-2.5 py-1 text-[11px] text-white backdrop-blur">
              {project.services[0]}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/80">{project.sample === false ? project.year : `Sample · ${String(index + 1).padStart(2, '0')}`}</span>
          </div>
          <p className="absolute left-5 right-5 top-16 max-w-[16rem] text-xl font-medium leading-tight tracking-[-0.02em] text-white">
            {project.title}
          </p>
          <p className="absolute inset-x-5 bottom-5 max-w-[18rem] text-xs leading-snug text-white/85 opacity-100 transition-all duration-500 lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-visible:translate-y-0 lg:group-focus-visible:opacity-100">
            {project.summary}
          </p>
        </div>
        <div className="mt-4 flex items-start justify-between gap-4">
          <div className="overflow-hidden">
            <p data-work-title className="text-lg font-medium uppercase leading-tight tracking-[-0.02em] text-white md:text-xl">
              {project.categoryLabel}
            </p>
            <p data-work-cat className="mt-1 text-[11px] uppercase tracking-[0.16em] text-white/50">
              {project.client} · {project.year}
            </p>
          </div>
          <span className="grid h-9 w-12 shrink-0 place-items-center rounded-full border border-brand text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-ink">
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>);

}