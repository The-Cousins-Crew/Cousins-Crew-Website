import React from 'react';
import { CalendarCheck, Eye, MessagesSquare, Users } from 'lucide-react';
import { processStages } from '../data/process';
import { usePageTitle } from '../hooks/usePageTitle';
import { PageHeader } from '../components/shared/PageHeader';
import { ParallaxImage } from '../components/motion/ParallaxImage';
import { Reveal } from '../components/motion/Reveal';
import { RevealText } from '../components/motion/RevealText';
import { ProjectInquiry } from '../components/shared/ProjectInquiry';
import { SectionLabel } from '../components/ui/SectionLabel';

const expectations = [
{ Icon: CalendarCheck, title: 'Weekly check-ins', text: 'A short, regular rhythm so progress and decisions stay visible.' },
{ Icon: Eye, title: 'Shared work in progress', text: 'Access to design files, prototypes and staging builds throughout.' },
{ Icon: MessagesSquare, title: 'Focused feedback rounds', text: 'Structured reviews with clear questions, not open-ended loops.' },
{ Icon: Users, title: 'One point of contact', text: 'A dedicated lead who knows your project end to end.' }];


export function ProcessPage() {
  usePageTitle('Process');
  return (
    <>
      <PageHeader
        label="Process"
        aside="Five stages"
        title={['From spark', <span key="b">to <em className="font-serif font-normal normal-case">shipped.</em></span>]}
        intro="Discover, define, design, develop, deliver. A clear sequence that keeps everyone aligned — and leaves room for the good ideas that appear along the way." />
      

      <section data-nav-theme="auto" aria-label="Process stages" className="bg-background section-space text-foreground">
        {processStages.map((s, i) =>
        <article key={s.number} className="grid gap-10 border-t border-border py-16 lg:grid-cols-12 lg:items-center">
            <div className={`lg:col-span-5 ${i % 2 ? 'lg:order-2 lg:col-start-8' : ''}`}>
              <ParallaxImage src={s.image} alt={`${s.title} stage`} className="aspect-[4/3] rounded-[24px]" reveal={i % 2 ? 'right' : 'left'} focal />
            </div>
            <div className={`lg:col-span-6 ${i % 2 ? 'lg:order-1' : 'lg:col-start-7'}`}>
              <div className="flex items-baseline gap-4">
                <span className="font-heading text-6xl font-medium tracking-[-0.05em] text-brand-deep dark:text-brand">{s.number}</span>
                <RevealText as="h2" lines={[s.title]} className="text-[clamp(2.4rem,5vw,5rem)] font-medium leading-none tracking-[-0.05em]" />
              </div>
              <p className="mt-6 text-xl font-medium tracking-[-0.02em]">{s.summary}</p>
              <p className="mt-3 max-w-xl text-muted-foreground">{s.description}</p>
              <Reveal stagger={0.08} className="mt-8 grid gap-8 sm:grid-cols-2">
                <div data-reveal-item>
                  <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">Activities</h3>
                  <ul className="mt-3 space-y-2">
                    {s.activities.map((a) =>
                  <li key={a} className="border-b border-border pb-2 text-sm">
                        {a}
                      </li>
                  )}
                  </ul>
                </div>
                <div data-reveal-item>
                  <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">Deliverables</h3>
                  <ul className="mt-3 space-y-2">
                    {s.deliverables.map((d) =>
                  <li key={d} className="flex items-center gap-2 border-b border-border pb-2 text-sm">
                        <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
                        {d}
                      </li>
                  )}
                  </ul>
                </div>
              </Reveal>
              <p className="mt-8 rounded-xl bg-surface p-4 text-sm">
                <span className="font-medium">Your role: </span>
                <span className="text-muted-foreground">{s.collaboration}</span>
              </p>
            </div>
          </article>
        )}
      </section>

      <section data-nav-theme="dark" className="bg-ink section-space text-white">
        <SectionLabel label="Client collaboration" aside="What to expect" className="text-white/80" />
        <RevealText lines={['Working with', <span key="b">the <em className="font-serif font-normal normal-case">crew.</em></span>]} className="mt-8 font-heading text-[clamp(2.4rem,5vw,5rem)] font-medium uppercase leading-[0.92] tracking-[-0.05em]" />
        <Reveal stagger={0.1} className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {expectations.map(({ Icon, title, text }) =>
          <div key={title} data-reveal-item className="group rounded-[22px] border border-white/15 p-6 transition-colors hover:border-brand">
              <Icon className="h-6 w-6 text-brand transition-transform duration-500 group-hover:-rotate-12" aria-hidden="true" />
              <h3 className="mt-10 text-xl font-medium tracking-[-0.03em]">{title}</h3>
              <p className="mt-2 text-sm text-white/70">{text}</p>
            </div>
          )}
        </Reveal>
      </section>
      <ProjectInquiry />
    </>);

}