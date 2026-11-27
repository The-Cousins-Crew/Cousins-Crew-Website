import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Plus } from 'lucide-react';
import { CrewMember } from '../../types/content';
import { ParallaxImage } from '../motion/ParallaxImage';
import { SampleBadge } from '../ui/SampleBadge';

type CrewCardProps = {member: CrewMember;expanded: boolean;onToggle: () => void;className?: string;};

export function CrewCard({ member, expanded, onToggle, className = '' }: CrewCardProps) {
  const panelId = `crew-panel-${member.id}`;
  return (
    <article data-crew-card className={`group min-w-0 ${className}`}>
      <div onClick={onToggle} className="cursor-pointer">
        <ParallaxImage
          src={member.image}
          alt={`Portrait for ${member.name}, ${member.role}`}
          className="aspect-[3/4] rounded-[22px]"
          hoverScale
          focal
          speed={5}>
          
          {member.nickname &&
          <SampleBadge className="absolute left-3 top-3 bg-black/40 text-white backdrop-blur" label={member.nickname} />
          }
        </ParallaxImage>
      </div>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={expanded}
        aria-controls={panelId}
        className="mt-4 flex w-full items-start justify-between gap-3 rounded-lg text-left">
        
        <span className="min-w-0 flex-1 overflow-hidden">
          <span data-crew-name className="block text-xl font-medium tracking-[-0.03em]">
            {member.name}
          </span>
          <span data-crew-role className="mt-1 block text-[11px] uppercase leading-snug tracking-[0.18em] text-muted-foreground">
            {member.role}
          </span>
          {member.nickname && <span className="sr-only">{member.nickname}</span>}
        </span>
        <span
          className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border transition-all duration-300 ${
          expanded ? 'rotate-45 border-brand bg-brand text-ink' : 'group-hover:border-foreground'}`
          }>
          
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span className="sr-only">{expanded ? 'Hide' : 'Show'} profile details</span>
        </span>
      </button>
      <AnimatePresence initial={false}>
        {expanded &&
        <motion.div
          id={panelId}
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden">
          
            <div className="space-y-4 pt-4 text-sm">
              <p className="leading-relaxed text-muted-foreground">{member.bio}</p>
              <div>
                <h4 className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">Skills</h4>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {member.skills.map((s) =>
                <li key={s} className="rounded-md border border-border px-2 py-0.5 text-xs">
                      {s}
                    </li>
                )}
                </ul>
              </div>
              <div>
                <h4 className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">Responsibilities</h4>
                <ul className="mt-2 space-y-1">
                  {member.responsibilities.map((r) =>
                <li key={r} className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-brand" aria-hidden="true" />
                      {r}
                    </li>
                )}
                </ul>
              </div>
              {member.portfolio ?
            <a href={member.portfolio} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 border-b border-foreground/30 pb-0.5 font-medium">
                  Portfolio <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a> :

            <p className="text-xs text-muted-foreground">Portfolio link to be added once verified.</p>
            }
            </div>
          </motion.div>
        }
      </AnimatePresence>
    </article>);

}