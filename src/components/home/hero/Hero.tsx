import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { images } from '../../../data/images';
import { services } from '../../../data/services';
import { ArrowButton } from '../../ui/ArrowButton';
import { SparkMark } from '../../ui/SparkMark';
import { CredibilityWidget } from './CredibilityWidget';
import { HeroCards } from './HeroCards';
import { useHeroMotion } from './useHeroMotion';

export function Hero() {
  const root = useRef<HTMLElement>(null);
  useHeroMotion(root);

  return (
    <section
      ref={root}
      data-nav-theme="dark"
      aria-label="Introduction"
      className="relative isolate overflow-hidden bg-ink text-white lg:min-h-[calc(100svh-2rem)]">
      
      {/* Background media */}
      <div data-hero-mask className="absolute inset-0 -z-10 overflow-hidden">
        <div data-pointer-bg className="absolute -inset-8">
          <div data-hero-depth className="absolute inset-0 origin-center">
            <img
              data-hero-img
              src={images.hero}
              alt=""
              loading="eager"
              className="h-full w-full object-cover object-[50%_35%]" />
            
          </div>
        </div>
        <div className="absolute inset-0 bg-black/40" />
        <div data-hero-shade className="absolute inset-0 bg-black opacity-0" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-ink" />
      </div>

      <div className="relative flex min-h-[100svh] flex-col section-space lg:min-h-[calc(100svh-2rem)]">
        <div data-hero-fore className="flex items-start justify-between gap-6 text-[11px] font-medium uppercase tracking-[0.2em] text-white/75">
          <p data-hero-meta>
            <span className="text-brand">(TCC)</span> The Cousins Crew — Creative Team
          </p>
          <p data-hero-meta className="hidden text-right md:block">
            Different minds.
            <br />
            One spark.
          </p>
        </div>

        {/* Headline */}
        <div data-pointer-head className="relative mt-8 lg:mt-4">
          <h1
            data-hero-headline
            className="font-heading text-[12.2vw] font-medium uppercase leading-[0.86] tracking-[-0.06em] sm:text-[10vw] lg:text-[7.4vw] xl:text-[8.2vw] 2xl:text-[9.4rem]">
            
            <span data-hero-line="0" className="block">
              <span className="block overflow-hidden pb-[0.05em]">
                <span data-hero-line-inner className="block">
                  Creative <span data-hero-word className="inline-block">minds.</span>
                </span>
              </span>
            </span>
            <span data-hero-line="1" className="block pl-[6vw] lg:pl-[22vw]">
              <span className="block overflow-hidden pb-[0.05em]">
                <span data-hero-line-inner className="flex items-center gap-[0.18em]">
                  Digital
                  <span data-hero-spark-wrap className="inline-block">
                    <span data-hero-spark className="block">
                      <SparkMark className="block h-[0.72em] w-[0.72em] text-brand" />
                    </span>
                  </span>
                </span>
              </span>
            </span>
            <span data-hero-line="2" className="block text-right">
              <span className="block overflow-hidden pb-[0.08em]">
                <span data-hero-line-inner className="block">
                  <span data-hero-word className="inline-block font-serif font-normal normal-case italic tracking-[-0.03em]">
                    experiences.
                  </span>
                </span>
              </span>
            </span>
          </h1>

          <div data-hero-fore className="absolute left-0 top-[44%] hidden max-w-[11rem] lg:block">
            <p data-hero-meta className="flex items-center gap-1 text-brand" aria-hidden="true">
              {services.map((s) =>
              <SparkMark key={s.slug} className="h-3 w-3" />
              )}
            </p>
            <p data-hero-meta className="mt-2 text-xs leading-snug text-white/80">
              5 specialisms. Design, development &amp; creative under one crew.
            </p>
          </div>
        </div>

        {/* Lower composition */}
        <div className="mt-10 grid gap-8 lg:mt-auto lg:grid-cols-12 lg:items-end">
          <div className="flex flex-col gap-6 lg:col-span-4">
            <p data-hero-fore className="max-w-[15rem] text-sm font-medium uppercase leading-snug tracking-wide">
              <span data-hero-meta className="block">We turn ideas into digital reality.</span>
            </p>
            <div data-pointer-widget>
              <div data-hero-widget>
                <CredibilityWidget />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-8 lg:items-end">
            <div data-hero-fore className="flex w-full flex-col gap-5 lg:flex-row lg:items-center lg:justify-end">
              <p data-hero-meta className="max-w-xs text-sm leading-snug text-white/80">
                UI/UX, websites, brand identity, e-commerce and digital content — designed and built together.
              </p>
              <div className="flex flex-wrap gap-3">
                <div data-hero-cta>
                  <ArrowButton to="/contact" variant="dark">
                    Start Project
                  </ArrowButton>
                </div>
                <div data-hero-cta>
                  <ArrowButton to="/projects" variant="light" icon={false}>
                    View Our Work
                  </ArrowButton>
                </div>
              </div>
            </div>
            <div data-pointer-cards className="hidden max-w-full overflow-hidden sm:block lg:justify-self-end">
              <HeroCards />
            </div>
          </div>
        </div>

        {/* Capability indicators */}
        <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/15 pt-3 lg:mt-4" aria-label="Capabilities">
          {services.map((s) =>
          <li key={s.slug} data-hero-cap>
              <Link
              to={`/services/${s.slug}`}
              className="group flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-white/65 transition-colors hover:text-white focus-visible:text-white">
              
                <span className="font-mono text-white/40 transition-colors group-hover:text-brand group-focus-visible:text-brand">{s.number}</span>
                {s.shortTitle}
                <span className="h-px w-0 bg-brand transition-all duration-300 group-hover:w-4 group-focus-visible:w-4" aria-hidden="true" />
              </Link>
            </li>
          )}
        </ul>
      </div>
    </section>);

}