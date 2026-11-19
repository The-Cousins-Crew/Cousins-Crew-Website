import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Award } from 'lucide-react';
import { images } from '../data/images';
import { services } from '../data/services';
import { usePageTitle } from '../hooks/usePageTitle';
import { PageHeader } from '../components/shared/PageHeader';
import { ParallaxImage } from '../components/motion/ParallaxImage';
import { Reveal } from '../components/motion/Reveal';
import { RevealText } from '../components/motion/RevealText';
import { WordEmphasis } from '../components/motion/WordEmphasis';
import { CrewGrid } from '../components/crew/CrewGrid';
import { ProjectInquiry } from '../components/shared/ProjectInquiry';
import { SectionLabel } from '../components/ui/SectionLabel';

const values = [
{ title: 'Curiosity', text: 'We ask why before we decide how. Good questions shape better work.' },
{ title: 'Craft', text: 'Details matter — in a pixel, a line of code or a sentence.' },
{ title: 'Candour', text: 'Honest feedback, clear timelines and no inflated promises.' },
{ title: 'Togetherness', text: 'Different minds, one spark. We win as a crew — with our clients.' }];


const collaboration = [
{ title: 'One shared brief', text: 'Strategy, design and development agree on goals before anything is made.' },
{ title: 'Open work in progress', text: 'You see drafts, prototypes and staging builds — not just final reveals.' },
{ title: 'Decisions you can trace', text: 'Every key decision is documented so your team understands the why.' }];


export function About() {
  usePageTitle('Studio');
  return (
    <>
      <PageHeader
        label="Studio"
        aside="The Cousins Crew"
        title={['Different minds.', <em key="b" className="font-serif font-normal normal-case">One spark.</em>]}
        titleLineClassNames={['', 'lg:pl-[18vw]']}
        intro="TCC is a creative crew of designers, developers and makers who believe the best digital work happens when different perspectives share one table."
        image={images.process}
        imageAlt="The crew collaborating around a workshop table" />
      

      <section data-nav-theme="auto" className="bg-background section-space text-foreground">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel label="Our story" />
          </div>
          <div className="lg:col-span-8">
            <WordEmphasis
              text="TCC started as a group of cousins with different skills and the same restlessness. One designed, one coded, one wrote, one thought in campaigns. Working together, we noticed the ideas got sharper — so we made it official."
              highlight={['cousins', 'together']}
              className="text-[clamp(1.6rem,3vw,2.8rem)] leading-[1.2] tracking-[-0.025em]" />
            
            <p className="mt-8 max-w-xl text-muted-foreground">Today we partner with teams who need design, development and creative thinking to work as one — without juggling separate agencies.</p>
          </div>
        </div>
      </section>

      <section data-nav-theme="dark" className="bg-ink section-space text-white">
        <div className="grid gap-6 md:grid-cols-2">
          {[
          { label: 'Mission', text: 'Turn ideas into useful, beautiful digital experiences that move the people who use them.' },
          { label: 'Vision', text: 'A studio where different minds build work that is clearer, braver and better made than any of us could alone.' }].
          map((m, i) =>
          <Reveal key={m.label} direction={i ? 'right' : 'left'} className="rounded-[24px] border border-white/15 p-8 md:p-12">
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-brand">{m.label}</p>
              <p className="mt-6 font-serif text-[clamp(1.8rem,3vw,2.8rem)] leading-[1.1]">{m.text}</p>
            </Reveal>
          )}
        </div>
      </section>

      <section data-nav-theme="auto" className="bg-background section-space text-foreground">
        <SectionLabel label="Values" aside="What we hold onto" />
        <ol className="mt-10">
          {values.map((v, i) =>
          <Reveal as="li" key={v.title} className="group grid gap-4 border-t border-border py-8 lg:grid-cols-12 lg:items-baseline">
              <span className="font-mono text-xs text-muted-foreground lg:col-span-1">0{i + 1}</span>
              <h2 className="text-[clamp(2.4rem,5vw,5rem)] font-medium leading-none tracking-[-0.05em] transition-colors duration-500 group-hover:text-brand-deep dark:group-hover:text-brand lg:col-span-6">
                {v.title}
              </h2>
              <p className="text-lg text-muted-foreground lg:col-span-4 lg:col-start-9">{v.text}</p>
            </Reveal>
          )}
        </ol>
      </section>

      <section data-nav-theme="auto" className="bg-surface section-space text-foreground">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel label="Collective expertise" />
            <RevealText lines={['Five crafts,', 'one table.']} className="mt-8 font-heading text-[clamp(2.4rem,4.6vw,4.6rem)] font-medium uppercase leading-[0.92] tracking-[-0.05em]" />
            <ParallaxImage src={images.wireframes} alt="Wireframe sketches on a designer's desk" className="mt-10 aspect-[4/3] rounded-[24px]" reveal="left" />
          </div>
          <ul className="lg:col-span-6 lg:col-start-7">
            {services.map((s) =>
            <li key={s.slug}>
                <Link to={`/services/${s.slug}`} className="group flex items-center justify-between gap-4 border-t border-border py-6">
                  <span className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-muted-foreground">{s.number}</span>
                    <span className="text-2xl font-medium tracking-[-0.03em] transition-transform duration-300 group-hover:translate-x-2 md:text-3xl">{s.title}</span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 transition-transform group-hover:rotate-45" aria-hidden="true" />
                </Link>
              </li>
            )}
          </ul>
        </div>
      </section>

      <section data-nav-theme="auto" className="bg-background section-space text-foreground">
        <SectionLabel label="How we collaborate" />
        <Reveal stagger={0.12} className="mt-10 grid gap-6 md:grid-cols-3">
          {collaboration.map((c, i) =>
          <div key={c.title} data-reveal-item className={`rounded-[22px] border border-border bg-card p-8 ${i === 1 ? 'md:mt-12' : ''}`}>
              <span className="font-mono text-xs text-brand-deep dark:text-brand">0{i + 1}</span>
              <h2 className="mt-6 text-2xl font-medium tracking-[-0.03em]">{c.title}</h2>
              <p className="mt-3 text-muted-foreground">{c.text}</p>
            </div>
          )}
        </Reveal>
      </section>

      <section data-nav-theme="auto" className="bg-background section-space text-foreground">
        <SectionLabel label="The crew" aside="The people" />
        <div className="mt-12">
          <CrewGrid />
        </div>
      </section>

      <section data-nav-theme="auto" className="bg-surface section-space text-foreground">
        <SectionLabel label="Verified achievements" />
        <div className="mt-8 flex flex-col items-start gap-4 rounded-[22px] border border-dashed border-border p-8 md:flex-row md:items-center">
          <Award className="h-8 w-8 text-muted-foreground" aria-hidden="true" />
          <p className="max-w-2xl text-muted-foreground">
            Awards, recognitions and measurable results will be listed here once verified. We prefer an empty shelf to an inflated one.
          </p>
        </div>
      </section>
      <ProjectInquiry />
    </>);

}