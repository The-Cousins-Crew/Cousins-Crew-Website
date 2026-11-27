import React, { useRef, useState } from 'react';
import { crew } from '../../data/crew';
import { gsap, useGSAP, MOTION_OK } from '../../utils/gsap';
import { CrewCard } from './CrewCard';
import { useCrewGridMotion } from './useCrewGridMotion';

const offsets = ['lg:mt-0', 'lg:mt-20', 'lg:mt-8', 'lg:mt-28', 'lg:mt-12', 'lg:mt-24'];

export function CrewGrid() {
  const pin = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState<string | null>(null);

  useCrewGridMotion(pin, track, crew.length);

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
          scrollTrigger: { trigger: pin.current, start: 'top 75%', toggleActions: 'play none play reverse' }
        });
      });
    },
    { scope: pin }
  );

  return (
    <div ref={pin} className="w-full overflow-hidden lg:min-h-[88svh] lg:flex lg:flex-col lg:justify-center">
      <div
        ref={track}
        data-crew-row
        className="no-scrollbar flex w-max snap-x snap-mandatory gap-4 overflow-x-auto pb-4 sm:gap-5 lg:gap-6 lg:overflow-visible lg:pb-6 lg:snap-none">
        
        {crew.map((member, i) =>
        <CrewCard
          key={member.id}
          member={member}
          expanded={expanded === member.id}
          onToggle={() => setExpanded((cur) => cur === member.id ? null : member.id)}
          className={`w-[min(78vw,19.5rem)] shrink-0 snap-start sm:w-[min(44vw,20rem)] lg:w-[min(26vw,18.5rem)] xl:w-[17.5rem] ${offsets[i % offsets.length]}`} />

        )}
      </div>
      <p className="mt-6 text-xs text-muted-foreground">Portraits are placeholders until crew photos are added.</p>
    </div>);

}