import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { services } from '../data/services';
import { projects } from '../data/projects';
import { usePageTitle } from '../hooks/usePageTitle';
import { PageHeader } from '../components/shared/PageHeader';
import { Reveal } from '../components/motion/Reveal';
import { RevealText } from '../components/motion/RevealText';
import { FaqList } from '../components/shared/FaqList';
import { ProjectCard } from '../components/work/ProjectCard';
import { ProjectInquiry } from '../components/shared/ProjectInquiry';
import { SectionLabel } from '../components/ui/SectionLabel';
import { NotFound } from './NotFound';

export function ServiceDetail() {
  const { slug } = useParams();
  const service = services.find((s) => s.slug === slug);
  usePageTitle(service ? service.title : 'Service not found');
  if (!service) return <NotFound />;

  const catalog = projects.filter((p) => p.listed !== false);
  const related = catalog.filter((p) => p.category === service.slug);
  const relatedWork = related.length ? related : catalog.slice(0, 2);
  const others = services.filter((s) => s.slug !== service.slug);
  const words = service.title.split(' ');
  const mid = Math.ceil(words.length / 2);

  return (
    <>
      <PageHeader
        label={`Specialism ${service.number}`}
        aside={<Link to="/services" className="hover:opacity-100">All services</Link>}
        title={[words.slice(0, mid).join(' '), <em key="b" className="font-serif font-normal normal-case">{words.slice(mid).join(' ')}</em>]}
        intro={service.description}
        image={service.image}
        imageAlt={`${service.title} visual`} />
      

      <section data-nav-theme="auto" className="bg-background section-space text-foreground">
        <SectionLabel label="Capabilities" aside={service.tagline} />
        <div className="mt-10">
          {service.capabilities.map((c, i) =>
          <Reveal key={c.title} className="group grid gap-4 border-t border-border py-10 transition-colors lg:grid-cols-12">
              <span className="font-mono text-xs text-muted-foreground lg:col-span-1">0{i + 1}</span>
              <h2 className="text-[clamp(1.8rem,3.4vw,3.2rem)] font-medium leading-none tracking-[-0.04em] transition-transform duration-500 group-hover:translate-x-2 lg:col-span-6">
                {c.title}
              </h2>
              <p className="text-lg leading-relaxed text-muted-foreground lg:col-span-4 lg:col-start-9">{c.text}</p>
            </Reveal>
          )}
        </div>
      </section>

      <section data-nav-theme="dark" className="bg-ink section-space text-white">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel label="Scope" className="text-white/80" />
            <RevealText lines={['What we', 'take on.']} className="mt-8 font-heading text-[clamp(2.4rem,4.4vw,4.4rem)] font-medium uppercase leading-[0.92] tracking-[-0.05em]" />
            <Reveal as="ul" stagger={0.06} className="mt-10 grid grid-cols-1 gap-x-6 sm:grid-cols-2">
              {service.scope.map((s) =>
              <li key={s} data-reveal-item className="border-t border-white/15 py-3 text-white/85">
                  {s}
                </li>
              )}
            </Reveal>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <SectionLabel label="Deliverables" className="text-white/80" />
            <Reveal as="ul" stagger={0.06} className="mt-8 flex flex-wrap gap-3">
              {service.deliverables.map((d) =>
              <li key={d} data-reveal-item className="rounded-xl border border-white/15 px-4 py-3 text-lg tracking-[-0.02em] transition-colors hover:border-brand hover:text-brand">
                  {d}
                </li>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      <section data-nav-theme="auto" className="bg-background section-space text-foreground">
        <SectionLabel label="Related work" aside={related.length ? 'Sample case studies' : 'More sample work'} />
        <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
          {relatedWork.map((p, i) =>
          <div key={p.slug} className={i % 2 ? 'md:mt-24' : ''}>
              <ProjectCard project={p} />
            </div>
          )}
        </div>
      </section>

      <section data-nav-theme="auto" className="bg-surface section-space text-foreground">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel label="FAQs" />
            <h2 className="mt-8 text-4xl font-medium tracking-[-0.04em]">About {service.shortTitle}</h2>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <FaqList faqs={service.faqs} idPrefix={`${service.slug}-faq`} />
          </div>
        </div>
        <nav aria-label="Other services" className="mt-20 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((o) =>
          <Link key={o.slug} to={`/services/${o.slug}`} className="group flex items-start justify-between gap-3 rounded-xl border border-border bg-background p-5 transition-colors hover:border-foreground">
              <span>
                <span className="font-mono text-xs text-muted-foreground">{o.number}</span>
                <span className="mt-2 block font-medium">{o.title}</span>
              </span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" aria-hidden="true" />
            </Link>
          )}
        </nav>
      </section>
      <ProjectInquiry />
    </>);

}