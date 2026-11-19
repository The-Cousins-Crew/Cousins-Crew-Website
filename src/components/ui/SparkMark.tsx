import React from 'react';

type SparkMarkProps = {className?: string;};

/** TCC spark — "Different minds. One spark." */
export function SparkMark({ className = '' }: SparkMarkProps) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false" className={className} fill="currentColor">
      <path d="M16 0C16.9 8.6 23.4 15.1 32 16C23.4 16.9 16.9 23.4 16 32C15.1 23.4 8.6 16.9 0 16C8.6 15.1 15.1 8.6 16 0Z" />
    </svg>);

}