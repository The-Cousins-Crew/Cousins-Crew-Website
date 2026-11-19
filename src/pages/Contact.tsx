import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { contactDetails, socialLinks } from '../data/navigation';
import { usePageTitle } from '../hooks/usePageTitle';
import { Reveal } from '../components/motion/Reveal';
import { RevealText } from '../components/motion/RevealText';
import { InquiryForm } from '../components/contact/InquiryForm';
import { SectionLabel } from '../components/ui/SectionLabel';

const nextSteps = ['We read your brief and reply within a few working days.', 'A short call to understand goals, scope and timing.', 'A clear proposal with phases, deliverables and investment.'];

export function Contact() {
  usePageTitle('Contact');
  return (
    <section data-nav-theme="auto" className="bg-background section-space text-foreground">
      <SectionLabel label="Contact" aside="Start a project" />
      <div className="mt-10 grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <RevealText
            as="h1"
            mode="load"
            delay={0.3}
            lines={['Got an idea?', <span key="b">Let&apos;s make it <em className="font-serif font-normal normal-case text-brand-deep dark:text-brand">real.</em></span>]}
            className="font-heading text-[clamp(2.8rem,6vw,6rem)] font-medium uppercase leading-[0.9] tracking-[-0.055em]" />
          
          <Reveal direction="left" delay={0.5} className="mt-10 space-y-10">
            <p className="max-w-md text-lg text-muted-foreground">Tell us about your project. The more context you share, the more useful our first reply will be.</p>
            <div>
              <h2 className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">What happens next</h2>
              <ol className="mt-4">
                {nextSteps.map((s, i) =>
                <li key={s} className="flex gap-4 border-t border-border py-4 text-sm">
                    <span className="font-mono text-xs text-brand-deep dark:text-brand">0{i + 1}</span>
                    {s}
                  </li>
                )}
              </ol>
            </div>
            <div>
              <h2 className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">Email</h2>
              <a href={`mailto:${contactDetails.email}`} className="group mt-3 inline-flex max-w-full items-center gap-2 break-all text-lg font-medium tracking-[-0.02em] sm:text-xl">
                {contactDetails.email}
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:rotate-45" aria-hidden="true" />
              </a>
              <p className="mt-1 text-xs text-muted-foreground">{contactDetails.emailNote}</p>
            </div>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {socialLinks.map((s) =>
              <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="border-b border-foreground/25 pb-0.5 hover:border-foreground">
                    {s.label}
                  </a>
                </li>
              )}
            </ul>
          </Reveal>
        </div>
        <Reveal direction="up" delay={0.4} className="lg:col-span-7">
          <InquiryForm />
        </Reveal>
      </div>
    </section>);

}