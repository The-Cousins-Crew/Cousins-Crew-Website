import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { articles } from '../../data/articles';
import { gsap, useGSAP, MOTION_OK } from '../../utils/gsap';
import { ArticleCard } from '../journal/ArticleCard';
import { RevealText } from '../motion/RevealText';
import { SectionLabel } from '../ui/SectionLabel';

export function LatestInsights() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>('[data-article-card]').forEach((card) => {
          gsap.from(card.querySelectorAll('[data-article-meta] > *'), {
            y: 12,
            opacity: 0,
            duration: 0.5,
            stagger: 0.06,
            delay: 0.4,
            ease: 'power3.out',
            scrollTrigger: { trigger: card, start: 'top 85%', toggleActions: 'play none play reverse' }
          });
        });
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} data-nav-theme="auto" aria-labelledby="insights-heading" className="bg-background section-space text-foreground">
      <SectionLabel label="Latest insights" aside="Journal" />
      <div className="mt-10 flex flex-wrap items-end justify-between gap-6">
        <RevealText
          id="insights-heading"
          lines={['Notes from', <span key="b">the <em className="font-serif font-normal normal-case">crew.</em></span>]}
          className="font-heading text-[clamp(2.4rem,5.4vw,5.6rem)] font-medium uppercase leading-[0.92] tracking-[-0.05em]" />
        
        <Link to="/journal" className="group inline-flex items-center gap-2 border-b border-foreground/30 pb-1 text-sm font-medium hover:border-foreground">
          All articles
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      </div>
      <div className="mt-14 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ArticleCard article={articles[0]} variant="feature" />
        </div>
        <div className="flex flex-col gap-8 lg:col-span-5 lg:pt-24">
          {articles.slice(1, 4).map((a) =>
          <div key={a.slug} className="border-t border-border pt-8">
              <ArticleCard article={a} variant="compact" />
            </div>
          )}
        </div>
      </div>
    </section>);

}