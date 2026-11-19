import React from 'react';
import { usePageTitle } from '../hooks/usePageTitle';
import { RevealText } from '../components/motion/RevealText';
import { ArrowButton } from '../components/ui/ArrowButton';
import { SparkMark } from '../components/ui/SparkMark';

export function NotFound() {
  usePageTitle('Page not found');
  return (
    <section data-nav-theme="dark" className="relative flex min-h-[90svh] flex-col justify-center overflow-hidden bg-ink section-space text-white">
      <SparkMark className="pointer-events-none absolute -right-[10vw] top-1/2 h-[60vw] w-[60vw] -translate-y-1/2 animate-spin-slow text-brand/15" />
      <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/60">
        <span className="text-brand">/</span> Error 404
      </p>
      <RevealText
        as="h1"
        mode="load"
        delay={0.2}
        lines={['Lost the', <span key="b"><em className="font-serif font-normal normal-case text-brand">spark?</em></span>]}
        className="relative mt-8 font-heading text-[clamp(3rem,11vw,11rem)] font-medium uppercase leading-[0.86] tracking-[-0.06em]" />
      
      <p className="relative mt-8 max-w-md text-lg text-white/70">The page you are looking for has moved or never existed. Let&apos;s get you back on track.</p>
      <div className="relative mt-10 flex flex-wrap gap-3">
        <ArrowButton to="/" variant="brand">
          Back to home
        </ArrowButton>
        <ArrowButton to="/projects" variant="light" icon={false}>
          View our work
        </ArrowButton>
      </div>
    </section>);

}