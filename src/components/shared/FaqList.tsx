import React from 'react';
import { FAQ } from '../../types/content';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../Accordion';

type FaqListProps = {faqs: FAQ[];idPrefix?: string;};

export function FaqList({ faqs, idPrefix = 'faq' }: FaqListProps) {
  return (
    <Accordion type="single" defaultValue={`${idPrefix}-0`} className="border-t border-border">
      {faqs.map((f, i) =>
      <AccordionItem key={f.q} value={`${idPrefix}-${i}`} className="border-b border-border">
          <AccordionTrigger className="py-6 text-left text-lg font-medium tracking-[-0.02em] hover:no-underline hover:text-brand-deep dark:hover:text-brand md:text-xl">
            {f.q}
          </AccordionTrigger>
          <AccordionContent className="max-w-2xl pb-6 text-base leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
        </AccordionItem>
      )}
    </Accordion>);

}