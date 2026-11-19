import React from 'react';

type SampleBadgeProps = {className?: string;label?: string;};

export function SampleBadge({ className = '', label = 'Sample' }: SampleBadgeProps) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-md border border-current px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] ${className}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
      {label}
    </span>);

}