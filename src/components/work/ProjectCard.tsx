import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Project } from '../../types/content';
import { ParallaxImage } from '../motion/ParallaxImage';
import { SampleBadge } from '../ui/SampleBadge';

type ProjectCardProps = {project: Project;aspect?: string;};

export function ProjectCard({ project, aspect = 'aspect-[4/3]' }: ProjectCardProps) {
  return (
    <article className="h-full">
      <Link to={`/projects/${project.slug}`} className="group block rounded-[22px]" aria-label={`${project.title} — view case study`}>
        <ParallaxImage src={project.image} alt="" className={`rounded-[22px] ${aspect}`} focal hoverScale speed={6}>
          <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4">
            <span className="rounded-full border border-white/30 bg-black/30 px-2.5 py-1 text-[11px] text-white backdrop-blur">{project.categoryLabel}</span>
            {project.sample !== false && <SampleBadge className="bg-black/30 text-white backdrop-blur" />}
          </div>
        </ParallaxImage>
        <div className="mt-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              {project.client} · {project.year}
            </p>
            <h3 className="mt-2 text-2xl font-medium tracking-[-0.03em] transition-colors group-hover:text-brand-deep dark:group-hover:text-brand md:text-3xl">
              {project.title}
            </h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
            <p className="mt-3 text-xs text-foreground/70">{project.services.join(' · ')}</p>
          </div>
          <span className="grid h-10 w-14 shrink-0 place-items-center rounded-full border border-border transition-all duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-ink">
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>);

}