import React from 'react';
import { useTheme } from '../../contexts/ThemeContext';

type LogoProps = {
  className?: string;
  /** Surface the mark sits on. Defaults to the active theme. */
  surface?: 'light' | 'dark';
};

export function Logo({ className = '', surface }: LogoProps) {
  const { theme } = useTheme();
  const onDark = (surface ?? theme) === 'dark';

  return (
    <img
      src={onDark ? '/logo-on-dark.png' : '/logo.png'}
      alt="The Cousins Crew"
      width={644}
      height={272}
      className={`h-8 w-auto ${className}`}
    />
  );
}
