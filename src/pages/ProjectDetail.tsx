import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react';
import { projects } from '../data/projects';
import { usePageTitle } from '../hooks/usePageTitle';
import { ParallaxImage } from '../components/motion/ParallaxImage';
import { Reveal } from '../components/motion/Reveal';
import { RevealText } from '../components/motion/RevealText';
import { ProjectInquiry } from '../components/shared/ProjectInquiry';
import { SampleBadge } from '../components/ui/SampleBadge';
import { SectionLabel } from '../components/ui/SectionLabel';
import { NotFound } from './NotFound';

export function ProjectDetail() {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  usePageTitle(project ? project.title : 'Project not found');
  if (!project) return <NotFound />;

  const prev = projects.find((p) => p.slug === project.prevSlug) ?? projects[(index - 1 + projects.length) % projects.length];
  const next = projects.find((p) => p.slug === project.nextSlug) ?? projects[(index + 1) % projects.length];
  const narrative = project.narrative ?? [
  { label: 'Research', text: project.research },
  { label: 'Strategy', text: project.strategy },
  { label: 'Design & development', text: project.designDev }];
  const titleLines = project.titleLines ?? project.title.split(' ').reduce<string[]>((acc, w, i) => i % 2 === 0 ? [...acc, w] : [...acc.slice(0, -1), `${acc[acc.length - 1]} ${w}`], []);


  return (
    <>
      <section data-nav-theme="dark" className="relative isolate flex min-h-[92svh] flex-col justify-end overflow-hidden bg-ink section-space text-white">
        <ParallaxImage src={project.image} alt="" eager reveal="none" speed={8} className="!absolute inset-0 -z-10 h-full w-full" />
        <div className="absolute inset-0 -z-10 bg-black/50" />
        <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-white/80">
          <Link to="/projects" className="inline-flex items-center gap-2 hover:text-white">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> All work
          </Link>
          <span aria-hidden="true">/</span>
          <span>{project.breadcrumbLabel ?? project.categoryLabel}</span>
          {project.sector &&
          <>
            <span aria-hidden="true">/</span>
            <span>{project.sector}</span>
          </>
          }
          {project.sample !== false && <SampleBadge className="ml-2 text-white" label="Sample case study" />}
        </div>
        <RevealText
          as="h1"
          mode="load"
          delay={0.3}
          lines={titleLines}
          className="mt-6 font-heading text-[clamp(2.8rem,8vw,8.5rem)] font-medium uppercase leading-[0.88] tracking-[-0.06em]" />
        
        <Reveal stagger={0.08} delay={0.6} className="mt-10 grid grid-cols-2 gap-6 border-t border-white/20 pt-6 md:grid-cols-4">
          {[
          ['Client', project.client],
          ['Category', project.categoryLabel],
          ['Year', project.year],
          ['Services', project.services.join(', ')]].
          map(([k, v]) =>
          <div key={k} data-reveal-item>
              <p className="text-[11px] uppercase tracking-[0.18em] text-white/55">{k}</p>
              <p className="mt-1 text-sm">{v}</p>
            </div>
          )}
        </Reveal>
      </section>

      <section data-nav-theme="auto" className="bg-background section-space text-foreground">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionLabel label="Overview" />
            <Reveal className="mt-6">
              <p className="whitespace-pre-line text-[clamp(1.5rem,2.6vw,2.4rem)] leading-[1.2] tracking-[-0.025em]">{project.overview}</p>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <SectionLabel label="Challenge" />
            <Reveal direction="right" className="mt-6">
              <p className="text-lg leading-relaxed text-muted-foreground">{project.challenge}</p>
            </Reveal>
            <h2 className="mt-12 text-[11px] font-medium uppercase tracking-[0.2em]">
              <span className="text-brand">/</span> Objectives
            </h2>
            <Reveal as="ol" stagger={0.1} className="mt-4">
              {project.objectives.map((o, i) =>
              <li key={o} data-reveal-item className="flex gap-4 border-t border-border py-4">
                  <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                  {o}
                </li>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      <section data-nav-theme="dark" className="bg-ink section-space text-white">
        <div className="grid gap-6 lg:grid-cols-12">
          <ParallaxImage src={project.gallery[0]} alt={project.galleryAlts?.[0] ?? `${project.title} gallery image 1`} className="aspect-[4/5] rounded-[24px] lg:col-span-5" reveal="up" focal />
          <div className="flex flex-col gap-6 lg:col-span-7">
            <ParallaxImage src={project.gallery[1]} alt={project.galleryAlts?.[1] ?? `${project.title} gallery image 2`} className="aspect-[16/10] rounded-[24px] lg:mt-24" reveal="left" focal />
            <ParallaxImage src={project.gallery[2]} alt={project.galleryAlts?.[2] ?? `${project.title} gallery image 3`} className="aspect-[16/9] w-full rounded-[24px] lg:ml-auto lg:w-3/4" reveal="right" focal />
          </div>
        </div>
      </section>

      <section data-nav-theme="auto" className="bg-background section-space text-foreground">
        {narrative.map((n, i) =>
        <Reveal key={n.label} className="grid gap-6 border-t border-border py-10 lg:grid-cols-12">
            <p className="font-mono text-xs text-muted-foreground lg:col-span-1">0{i + 1}</p>
            <h2 className="text-3xl font-medium tracking-[-0.04em] lg:col-span-4">{n.label}</h2>
            <p className="whitespace-pre-line text-lg leading-relaxed text-muted-foreground lg:col-span-6 lg:col-start-7">{n.text}</p>
          </Reveal>
        )}

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionLabel label="Key features" />
            <Reveal as="ul" stagger={0.08} className="mt-6 grid gap-3 sm:grid-cols-2">
              {project.features.map((f) =>
              <li key={f} data-reveal-item className="rounded-xl border border-border bg-card p-5 text-base font-medium">
                  {f}
                </li>
              )}
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            {project.outcomes ?
            <>
              <SectionLabel label="Design outcomes" />
              {project.outcomesNote &&
              <p className="mt-6 text-sm leading-relaxed text-muted-foreground">{project.outcomesNote}</p>
              }
              <div className="mt-6 flex flex-col gap-3">
                {project.outcomes.map((outcome) =>
                <div key={outcome} className="flex gap-4 rounded-xl border border-dashed border-border p-6">
                  <ShieldCheck className="h-6 w-6 shrink-0 text-muted-foreground" aria-hidden="true" />
                  <p className="text-sm leading-relaxed text-muted-foreground">{outcome}</p>
                </div>
                )}
              </div>
            </> :
            <>
              <SectionLabel label="Verified outcomes" />
              <div className="mt-6 flex gap-4 rounded-xl border border-dashed border-border p-6">
                <ShieldCheck className="h-6 w-6 shrink-0 text-muted-foreground" aria-hidden="true" />
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Outcomes are only published once verified with the client. This sample case study has no measured results to report.
                </p>
              </div>
            </>
            }
            <h2 className="mt-12 text-[11px] font-medium uppercase tracking-[0.2em]">
              <span className="text-brand">/</span> Credits
            </h2>
            <dl className="mt-4">
              {project.credits.map((c) =>
              <div key={c.role} className="flex justify-between gap-4 border-t border-border py-3 text-sm">
                  <dt className="text-muted-foreground">{c.role}</dt>
                  <dd className="text-right">{c.name}</dd>
                </div>
              )}
            </dl>
          </div>
        </div>
      </section>

      <nav aria-label="More projects" data-nav-theme="auto" className="grid border-t border-border bg-background text-foreground md:grid-cols-2">
        {[
        { p: prev, label: 'Previous project', category: project.prevCategory ?? prev.categoryLabel, Icon: ArrowLeft, align: '' },
        { p: next, label: 'Next project', category: project.nextCategory ?? next.categoryLabel, Icon: ArrowRight, align: 'md:items-end md:text-right md:border-l' }].
        map(({ p, label, category, Icon, align }) =>
        <Link key={label} to={`/projects/${p.slug}`} className={`group flex flex-col gap-4 border-border section-space transition-colors hover:bg-surface ${align}`}>
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              {label === 'Previous project' && <Icon className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" aria-hidden="true" />}
              {label}
              {label === 'Next project' && <Icon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />}
            </span>
            <span className="text-3xl font-medium tracking-[-0.04em] md:text-5xl">{p.title}</span>
            <span className="text-sm text-muted-foreground">{category}</span>
          </Link>
        )}
      </nav>
      <ProjectInquiry copy={project.inquiry} />
    </>);

}