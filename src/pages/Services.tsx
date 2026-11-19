import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { generalFaqs, services } from '../data/services';
import { projects } from '../data/projects';
import { images } from '../data/images';
import { usePageTitle } from '../hooks/usePageTitle';
import { PageHeader } from '../components/shared/PageHeader';
import { ParallaxImage } from '../components/motion/ParallaxImage';
import { Reveal } from '../components/motion/Reveal';
import { RevealText } from '../components/motion/RevealText';
import { FaqList } from '../components/shared/FaqList';
import { ProjectCard } from '../components/work/ProjectCard';
import { ProjectInquiry } from '../components/shared/ProjectInquiry';
import { SectionLabel } from '../components/ui/SectionLabel';

export function Services() {
  usePageTitle('Services');
  return (
    <>
      <PageHeader
        label="Services"
        aside="Five specialisms"
        title={['Five specialisms.', <span key="b">One <em className="font-serif font-normal normal-case">crew.</em></span>]}
        intro="Product design, websites, brand identity, e-commerce and digital content. Use one specialism or combine them — the same crew plans, designs and builds."
        image={images.swatches}
        imageAlt="Colour swatches and typography specimens on a dark table" />
      

      <section data-nav-theme="dark" aria-label="Specialisms" className="bg-ink section-space text-white">
        {services.map((s, i) =>
        <article key={s.slug} className="grid gap-10 border-t border-white/15 py-14 lg:grid-cols-12 lg:items-center">
            <div className={`lg:col-span-5 ${i % 2 ? 'lg:order-2 lg:col-start-8' : ''}`}>
              <Link to={`/services/${s.slug}`} className="group block" tabIndex={-1} aria-hidden="true">
                <ParallaxImage src={s.image} alt="" className="aspect-[4/3] rounded-[24px]" hoverScale focal reveal={i % 2 ? 'right' : 'left'} />
              </Link>
            </div>
            <div className={`lg:col-span-6 ${i % 2 ? 'lg:order-1' : 'lg:col-start-7'}`}>
              <p className="font-mono text-sm text-brand">{s.number}</p>
              <h2 className="mt-3 text-[clamp(2.2rem,4.4vw,4.4rem)] font-medium leading-[0.95] tracking-[-0.045em]">{s.title}</h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">{s.description}</p>
              <h3 className="mt-8 text-[11px] font-medium uppercase tracking-[0.2em] text-white/55">Deliverables</h3>
              <Reveal as="ul" stagger={0.05} className="mt-3 flex flex-wrap gap-2">
                {s.deliverables.map((d) =>
              <li key={d} data-reveal-item className="rounded-md border border-white/15 px-2.5 py-1 text-xs text-white/80">
                    {d}
                  </li>
              )}
              </Reveal>
              <Link to={`/services/${s.slug}`} className="group mt-8 inline-flex items-center gap-3 text-sm font-medium">
                <span className="grid h-10 w-14 place-items-center rounded-full border border-white/25 transition-all group-hover:border-brand group-hover:bg-brand group-hover:text-ink">
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" aria-hidden="true" />
                </span>
                Explore {s.shortTitle}
              </Link>
            </div>
          </article>
        )}
      </section>

      <section data-nav-theme="auto" className="bg-background section-space text-foreground">
        <SectionLabel label="Related work" aside="Sample case studies" />
        <RevealText lines={['Specialisms', 'in practice.']} className="mt-8 font-heading text-[clamp(2.4rem,5vw,5rem)] font-medium uppercase leading-[0.92] tracking-[-0.05em]" />
        <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-3">
          {[projects[0], projects[2], projects[5]].map((p, i) =>
          <div key={p.slug} className={i === 1 ? 'md:mt-20' : ''}>
              <ProjectCard project={p} aspect="aspect-[4/5]" />
            </div>
          )}
        </div>
      </section>

      <section data-nav-theme="auto" className="bg-surface section-space text-foreground">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel label="FAQs" />
            <RevealText lines={['Good', 'questions.']} className="mt-8 font-heading text-[clamp(2.4rem,4.4vw,4.4rem)] font-medium uppercase leading-[0.92] tracking-[-0.05em]" />
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <FaqList faqs={generalFaqs} idPrefix="services-faq" />
          </div>
        </div>
      </section>
      <ProjectInquiry />
    </>);

}