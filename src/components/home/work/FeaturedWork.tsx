import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '../../../data/projects';
import { gsap, useGSAP, MOTION_OK, DESKTOP_MOTION } from '../../../utils/gsap';
import { WorkCard } from './WorkCard';

const featured = projects;

const cardLayout = {
  mobile: { width: 'w-[84vw] sm:w-[72vw]', height: 'aspect-[4/5]', offset: '', speed: 0 },
  desktop: { width: 'w-full', height: 'aspect-[4/5] lg:aspect-[3/4]', offset: '', speed: 0 },
  desktopAlt: { width: 'w-full', height: 'aspect-[4/5] lg:aspect-[3/4]', offset: 'lg:mt-16', speed: 0 }
};

function useFeaturedAppear(section: React.RefObject<HTMLElement>) {
  useGSAP(
    () => {
      const root = section.current;
      if (!root) return;

      const revealCards = (selector: string) => {
        gsap.utils.toArray<HTMLElement>(selector, root).forEach((card) => {
          const mask = card.querySelector('[data-work-mask]');
          const img = card.querySelector('[data-work-img]');
          const meta = card.querySelectorAll('[data-work-title], [data-work-cat]');
          const tl = gsap.timeline({
            scrollTrigger: { trigger: card, start: 'top 88%', toggleActions: 'play none play reverse' }
          });
          if (mask) {
            tl.fromTo(
              mask,
              { clipPath: 'inset(0% 0% 100% 0%)' },
              { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.05, ease: 'expo.inOut' }
            );
          }
          if (img) tl.from(img, { scale: 1.22, duration: 1.25, ease: 'expo.out' }, 0.06);
          if (meta.length) {
            tl.from(meta, { yPercent: 110, opacity: 0, duration: 0.7, stagger: 0.07, ease: 'power3.out' }, 0.4);
          }
        });
      };

      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from('[data-work-appear="label"]', {
          y: 22,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: { trigger: root, start: 'top 82%', toggleActions: 'play none play reverse' }
        });
        gsap.from('[data-work-appear="intro"]', {
          y: 26,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: root, start: 'top 80%', toggleActions: 'play none play reverse' }
        });
      });

      mm.add('(max-width: 1023px)', () => {
        gsap.from('[data-work-appear="mobile-meta"]', {
          y: 18,
          opacity: 0,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: { trigger: root, start: 'top 78%', toggleActions: 'play none play reverse' }
        });
        revealCards('[data-work-mobile] [data-work-card]');
        gsap.from('[data-work-archive]', {
          y: 36,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: { trigger: '[data-work-archive]', start: 'top 92%', toggleActions: 'play none play reverse' }
        });
      });

      mm.add(DESKTOP_MOTION, () => {
        gsap.from('[data-work-aside]', {
          x: -48,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: '[data-work-desktop]', start: 'top 78%', toggleActions: 'play none play reverse' }
        });
        gsap.from('[data-work-aside] a', {
          y: 16,
          opacity: 0,
          duration: 0.65,
          delay: 0.35,
          ease: 'power3.out',
          scrollTrigger: { trigger: '[data-work-desktop]', start: 'top 78%', toggleActions: 'play none play reverse' }
        });
        revealCards('[data-work-desktop] [data-work-card]');
      });
    },
    { scope: section }
  );
}

export function FeaturedWork() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useFeaturedAppear(section);

  const onNativeScroll = () => {
    const t = track.current;
    if (!t) return;
    const max = t.scrollWidth - t.clientWidth;
    const progress = max > 0 ? t.scrollLeft / max : 0;
    if (bar.current) bar.current.style.transform = `scaleX(${progress})`;
    if (featured.length > 1) {
      setActive(Math.min(featured.length - 1, Math.round(progress * (featured.length - 1))));
    }
  };

  const focusCard = (card: HTMLElement) => {
    card.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
  };

  return (
    <section
      ref={section}
      data-nav-theme="dark"
      aria-labelledby="work-heading"
      className="relative overflow-hidden bg-ink section-space text-white">
      
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p data-work-appear="label" className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/55">
            <span className="text-brand">/</span> Featured work
          </p>
          <h2 id="work-heading" className="sr-only">
            Featured work
          </h2>
        </div>
        <div data-work-appear="mobile-meta" className="flex items-center gap-4 lg:hidden" aria-live="polite">
          <span className="font-mono text-xs tabular-nums text-white/70">
            {String(active + 1).padStart(2, '0')} / {String(featured.length).padStart(2, '0')}
          </span>
          <span className="max-w-[14rem] truncate text-sm text-white">{featured[active].title}</span>
          <div className="h-px w-28 overflow-hidden bg-white/15">
            <div ref={bar} className="h-full origin-left scale-x-0 bg-brand" />
          </div>
        </div>
      </div>

      <p data-work-appear="intro" className="mt-8 max-w-md text-lg leading-relaxed text-white/70 lg:mt-6">
        E-commerce and brand experiences built with TCC clients.
      </p>

      <div
        ref={track}
        data-work-mobile
        onScroll={onNativeScroll}
        className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 lg:hidden">
        
        {featured.map((project, i) =>
        <WorkCard
          key={project.slug}
          project={project}
          index={i}
          layout={cardLayout.mobile}
          onFocusCard={focusCard} />
        )}
        <Link
          to="/projects"
          data-work-archive
          className="group flex w-[84vw] shrink-0 snap-start flex-col justify-between rounded-[24px] border border-white/15 p-6 sm:w-[72vw]">
          
          <span className="text-[11px] uppercase tracking-[0.2em] text-white/55">All projects</span>
          <span>
            <span className="block text-3xl font-medium leading-[0.95] tracking-[-0.04em]">
              See the <em className="font-serif font-normal">full</em> archive
            </span>
            <span className="mt-6 grid h-12 w-12 place-items-center rounded-full bg-brand text-ink transition-transform duration-500 group-hover:rotate-45">
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </span>
          </span>
        </Link>
      </div>

      <div data-work-desktop className="mt-12 hidden gap-10 lg:grid lg:grid-cols-12 lg:items-start">
        <div data-work-aside className="lg:col-span-4 lg:pt-4">
          <p className="font-heading text-4xl font-medium uppercase leading-[0.95] tracking-[-0.04em] text-white/30 xl:text-5xl">
            Nutriments
            <br />
            &amp; Brown
            <br />
            Fening Tea
          </p>
          <Link
            to="/projects"
            className="group mt-10 inline-flex items-center gap-3 border-b border-white/30 pb-1 text-sm font-medium hover:border-brand">
            
            View all work
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:col-span-8">
          {featured.map((project, i) =>
          <WorkCard
            key={project.slug}
            project={project}
            index={i}
            layout={i === 1 ? cardLayout.desktopAlt : cardLayout.desktop}
            onFocusCard={focusCard} />
          )}
        </div>
      </div>
    </section>);

}