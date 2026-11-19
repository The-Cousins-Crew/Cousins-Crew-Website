import React, { useRef } from 'react';
import { gsap, useGSAP, MOTION_OK } from '../../utils/gsap';

type WordEmphasisProps = {
  text: string;
  highlight?: string[];
  className?: string;
  start?: string;
  end?: string;
};

/** Words transition from muted to full contrast as the paragraph scrolls through the viewport. */
export function WordEmphasis({ text, highlight = [], className = '', start = 'top 82%', end = 'bottom 50%' }: WordEmphasisProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(' ');

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        if (!ref.current) return;
        gsap.fromTo(
          ref.current.querySelectorAll('[data-word]'),
          { opacity: 0.18 },
          { opacity: 1, ease: 'none', stagger: 0.08, scrollTrigger: { trigger: ref.current, start, end, scrub: true } }
        );
      });
    },
    { scope: ref }
  );

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => {
        const clean = word.replace(/[.,!?]/g, '').toLowerCase();
        const isHighlight = highlight.includes(clean);
        return (
          <React.Fragment key={`${word}-${i}`}>
            <span data-word className={isHighlight ? 'text-brand' : undefined}>
              {word}
            </span>{' '}
          </React.Fragment>);

      })}
    </p>);

}