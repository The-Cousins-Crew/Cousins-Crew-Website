import React, { useRef, useState } from 'react';
import { crew } from '../../data/crew';
import { gsap, useGSAP, DESKTOP_MOTION, MOTION_OK } from '../../utils/gsap';
import { CrewCard } from './CrewCard';

const offsets = ['lg:mt-0', 'lg:mt-20', 'lg:mt-8', 'lg:mt-28'];

export function CrewGrid() {
  const ref = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState<string | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from('[data-crew-name], [data-crew-role]', {
          yPercent: 100,
          opacity: 0,
          duration: 0.8,
          stagger: 0.08,
          delay: 0.5,
          ease: 'expo.out',
          scrollTrigger: { trigger: ref.current, start: 'top 75%', toggleActions: 'play none play reverse' }
        });
      });
      mm.add(DESKTOP_MOTION, () => {
        gsap.fromTo(
          '[data-crew-row]',
          { x: 60 },
          { x: -60, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true } }
        );
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref}>
      <div
        data-crew-row
        className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 lg:grid lg:grid-cols-4 lg:items-start lg:gap-6 lg:overflow-visible">
        
        {crew.map((member, i) =>
        <CrewCard
          key={member.id}
          member={member}
          expanded={expanded === member.id}
          onToggle={() => setExpanded((cur) => cur === member.id ? null : member.id)}
          className={`w-[72vw] shrink-0 snap-start sm:w-[44vw] lg:w-auto ${offsets[i % offsets.length]}`} />

        )}
      </div>
      <p className="mt-6 text-xs text-muted-foreground">Portraits are placeholders until crew photos are added.</p>
    </div>);

}