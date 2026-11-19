import React, { ReactNode } from 'react';

type SectionLabelProps = {label: string;aside?: ReactNode;className?: string;};

export function SectionLabel({ label, aside, className = '' }: SectionLabelProps) {
  return (
    <div className={`flex items-center justify-between gap-4 text-[11px] font-medium uppercase tracking-[0.2em] ${className}`}>
      <span data-label className="flex items-center gap-2">
        <span className="text-brand">/</span>
        {label}
      </span>
      {aside &&
      <span data-label className="text-right opacity-60">
          {aside}
        </span>
      }
    </div>);

}