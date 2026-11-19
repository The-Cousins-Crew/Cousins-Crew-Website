import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { format } from 'date-fns';
import { articles } from '../data/articles';
import { usePageTitle } from '../hooks/usePageTitle';
import { ParallaxImage } from '../components/motion/ParallaxImage';
import { Reveal } from '../components/motion/Reveal';
import { RevealText } from '../components/motion/RevealText';
import { ArticleCard } from '../components/journal/ArticleCard';
import { SectionLabel } from '../components/ui/SectionLabel';
import { SparkMark } from '../components/ui/SparkMark';
import { NotFound } from './NotFound';

export function Article() {
  const { slug } = useParams();
  const article = articles.find((a) => a.slug === slug);
  usePageTitle(article ? article.title : 'Article not found');
  if (!article) return <NotFound />;

  const related = articles.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <>
      <article data-nav-theme="auto" className="bg-background text-foreground">
        <header className="section-space">
          <Link to="/journal" className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Journal
          </Link>
          <Reveal stagger={0.08} className="mt-8 flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            <span data-reveal-item className="text-brand-deep dark:text-brand">{article.category}</span>
            <span data-reveal-item aria-hidden="true">·</span>
            <time data-reveal-item dateTime={article.date}>{format(new Date(article.date), 'dd MMMM yyyy')}</time>
            <span data-reveal-item aria-hidden="true">·</span>
            <span data-reveal-item>{article.readTime}</span>
          </Reveal>
          <RevealText
            as="h1"
            mode="load"
            delay={0.3}
            lines={[article.title]}
            className="mt-6 max-w-5xl font-heading text-[clamp(2.4rem,5.6vw,5.8rem)] font-medium leading-[0.95] tracking-[-0.05em]" />
          
          <p className="mt-8 flex items-center gap-3 text-sm">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-ink">
              <SparkMark className="h-4 w-4 text-brand" />
            </span>
            <span>
              By <span className="font-medium">{article.author}</span>
            </span>
          </p>
        </header>
        <div className="section-mx">
          <ParallaxImage src={article.image} alt="" eager className="aspect-[16/9] rounded-[24px] md:aspect-[21/9]" speed={8} revealStart="top 98%" />
        </div>

        <div className="grid gap-12 section-space lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <p className="text-sm text-muted-foreground lg:sticky lg:top-28">{article.excerpt}</p>
          </aside>
          <div className="max-w-2xl space-y-10 lg:col-span-7 lg:col-start-5">
            {article.body.map((section, i) =>
            <Reveal key={i} as="section">
                {section.heading && <h2 className="mb-4 text-3xl font-medium tracking-[-0.03em]">{section.heading}</h2>}
                {section.paragraphs.map((p) =>
              <p key={p} className={`mt-4 leading-relaxed text-foreground/80 ${i === 0 ? 'font-serif text-2xl leading-snug text-foreground md:text-3xl' : 'text-lg'}`}>
                    {p}
                  </p>
              )}
              </Reveal>
            )}
          </div>
        </div>
      </article>

      <section data-nav-theme="auto" aria-label="Related articles" className="border-t border-border bg-surface section-space text-foreground">
        <SectionLabel label="Related articles" />
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          {related.map((a) =>
          <ArticleCard key={a.slug} article={a} />
          )}
        </div>
      </section>
    </>);

}