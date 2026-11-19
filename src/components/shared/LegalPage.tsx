import React from 'react';
import { LegalSection } from '../../types/content';
import { Reveal } from '../motion/Reveal';
import { PageHeader } from './PageHeader';

type LegalPageProps = {label: string;title: string[];updated: string;sections: LegalSection[];};

export function LegalPage({ label, title, updated, sections }: LegalPageProps) {
  return (
    <>
      <PageHeader label={label} aside={`Last updated ${updated}`} title={title} intro="Sample legal copy for layout purposes. Replace with reviewed, legally verified text before launch." />
      <section data-nav-theme="auto" className="bg-background section-space text-foreground">
        <div className="grid gap-12 lg:grid-cols-12">
          <nav aria-label="On this page" className="hidden lg:col-span-3 lg:block">
            <ol className="sticky top-28 space-y-2 text-sm text-muted-foreground">
              {sections.map((s, i) =>
              <li key={s.heading}>
                  <a href={`#legal-${i}`} className="hover:text-foreground">
                    {String(i + 1).padStart(2, '0')} — {s.heading}
                  </a>
                </li>
              )}
            </ol>
          </nav>
          <div className="space-y-12 lg:col-span-8 lg:col-start-5">
            {sections.map((s, i) =>
            <Reveal key={s.heading} as="section" className="scroll-mt-28 border-t border-border pt-8">
                <h2 id={`legal-${i}`} className="text-2xl font-medium tracking-[-0.03em]">
                  <span className="mr-3 font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, '0')}</span>
                  {s.heading}
                </h2>
                {s.paragraphs.map((p) =>
              <p key={p} className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
                    {p}
                  </p>
              )}
              </Reveal>
            )}
          </div>
        </div>
      </section>
    </>);

}