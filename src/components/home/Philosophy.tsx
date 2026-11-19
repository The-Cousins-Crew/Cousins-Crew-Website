import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { images } from '../../data/images';
import { philosophyPoints, studioStats } from '../../data/home';
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from '../../utils/gsap';
import { ParallaxImage } from '../motion/ParallaxImage';
import { SectionLabel } from '../ui/SectionLabel';
import { StatCounter } from './StatCounter';

const statement = [
{ words: ['Different', 'minds.'], serif: false, indent: '' },
{ words: ['One', 'spark.'], serif: true, indent: 'pl-4 sm:pl-[10vw]' },
{ words: ['Work', 'that', 'moves'], serif: false, indent: '' },
{ words: ['ideas', 'forward.'], serif: false, indent: 'pl-6 sm:pl-[12vw] lg:pl-[18vw]' }];


export function Philosophy() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from('[data-line-inner]', {
          yPercent: 115,
          duration: 1.2,
          stagger: 0.12,
          ease: 'expo.out',
          scrollTrigger: { trigger: '[data-ph-statement]', start: 'top 80%', toggleActions: 'play none play reverse' }
        });
        gsap.fromTo(
          '[data-ph-word]',
          { opacity: 0.2 },
          { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: '[data-ph-statement]', start: 'top 70%', end: 'bottom 40%', scrub: true } }
        );
        gsap.fromTo(
          '[data-ph-media]',
          { y: 120 },
          { y: -120, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true } }
        );
        gsap.from('[data-ph-point]', {
          x: 60,
          opacity: 0,
          duration: 0.9,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: { trigger: '[data-ph-points]', start: 'top 80%', toggleActions: 'play none play reverse' }
        });
      });
      ScrollTrigger.create({
        trigger: '[data-ph-about]',
        start: 'top 75%',
        toggleClass: { targets: '[data-ph-about]', className: 'is-ready' }
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} data-nav-theme="auto" aria-labelledby="philosophy-heading" className="relative overflow-hidden bg-background section-space text-foreground">
      <SectionLabel label="Studio philosophy" aside="(03)" />

      <h2
        id="philosophy-heading"
        data-ph-statement
        className="mt-12 font-heading text-[clamp(2.6rem,7.4vw,8rem)] font-medium uppercase leading-[0.9] tracking-[-0.055em]">
        
        {statement.map((line, i) =>
        <span key={i} className={`block overflow-hidden pb-[0.08em] ${line.indent}`}>
            <span data-line-inner className="block">
              {line.words.map((w, j) =>
            <React.Fragment key={j}>
                  <span
                data-ph-word
                className={line.serif ? 'font-serif font-normal normal-case italic tracking-[-0.03em] text-brand-deep dark:text-brand' : ''}>
                
                    {w}
                  </span>{' '}
                </React.Fragment>
            )}
            </span>
          </span>
        )}
      </h2>

      <div className="mt-20 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div data-ph-media>
            <ParallaxImage
              src={images.process}
              alt="TCC crew arranging sketches and screens on a workshop table"
              className="aspect-[4/5] rounded-[24px]"
              reveal="left"
              speed={6} />
            
          </div>
        </div>
        <div className="flex flex-col justify-between gap-12 lg:col-span-6 lg:col-start-7">
          <ol data-ph-points className="flex flex-col">
            {philosophyPoints.map((p, i) =>
            <li key={p.title} data-ph-point className="grid grid-cols-[3rem_1fr] gap-4 border-t border-border py-7">
                <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                <div>
                  <h3 className="text-2xl font-medium tracking-[-0.03em]">{p.title}</h3>
                  <p className="mt-2 max-w-lg text-base leading-relaxed text-muted-foreground">{p.text}</p>
                </div>
              </li>
            )}
          </ol>
          <Link
            to="/about"
            data-ph-about
            className="group inline-flex w-fit items-center gap-4 rounded-full border border-border py-2 pl-6 pr-2 text-sm font-medium transition-all duration-700 [&.is-ready]:border-foreground [&.is-ready]:bg-foreground [&.is-ready]:text-background">
            
            About TCC
            <span className="grid h-10 w-10 place-items-center rounded-full bg-brand text-ink transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </div>

      <div className="mt-24 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {studioStats.map((s, i) =>
        <StatCounter key={s.label} value={s.value} label={s.label} text={s.text} index={i} />
        )}
      </div>
    </section>);

}