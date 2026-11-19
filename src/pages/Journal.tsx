import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { articleCategories, articles } from '../data/articles';
import { usePageTitle } from '../hooks/usePageTitle';
import { refreshScroll } from '../utils/gsap';
import { PageHeader } from '../components/shared/PageHeader';
import { ArticleCard } from '../components/journal/ArticleCard';
import { Input } from '../components/Input';

export function Journal() {
  usePageTitle('Journal');
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();
  const filtered = articles.filter(
    (a) =>
    (category === 'All' || a.category === category) && (
    !q || a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q) || a.category.toLowerCase().includes(q))
  );
  const isFiltering = category !== 'All' || Boolean(q);
  const featured = articles[0];
  const list = isFiltering ? filtered : filtered.filter((a) => a.slug !== featured.slug);

  useEffect(() => {
    const id = window.setTimeout(refreshScroll, 450);
    return () => window.clearTimeout(id);
  }, [category, q]);

  return (
    <>
      <PageHeader
        label="Journal"
        aside="Notes from the crew"
        title={['Thinking', <span key="b">out <em className="font-serif font-normal normal-case">loud.</em></span>]}
        intro="Ideas, methods and lessons from our work in product design, branding, development and e-commerce." />
      

      <section data-nav-theme="auto" className="bg-background section-space text-foreground">
        {!isFiltering &&
        <div className="mb-20 border-t border-border pt-10">
            <p className="mb-6 text-[11px] font-medium uppercase tracking-[0.2em]">
              <span className="text-brand">/</span> Featured article
            </p>
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-9">
                <ArticleCard article={featured} variant="feature" />
              </div>
            </div>
          </div>
        }

        <div className="flex flex-col gap-4 border-y border-border py-4 md:flex-row md:items-center md:justify-between">
          <div role="group" aria-label="Filter by category" className="no-scrollbar flex gap-2 overflow-x-auto">
            {articleCategories.map((c) => {
              const active = category === c;
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(c)}
                  className={`relative shrink-0 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${active ? 'text-background' : 'text-foreground/70 hover:text-foreground'}`}>
                  
                  {active && <motion.span layoutId="journal-filter" className="absolute inset-0 rounded-xl bg-foreground" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                  <span className="relative">{c}</span>
                </button>);

            })}
          </div>
          <div className="relative w-full md:w-80">
            <label htmlFor="journal-search" className="sr-only">
              Search articles
            </label>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <Input
              id="journal-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles"
              className="h-11 w-full rounded-xl border border-input bg-background pl-11 pr-10 text-sm focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-brand/30" />
            
            {query &&
            <button type="button" onClick={() => setQuery('')} aria-label="Clear search" className="absolute right-2 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full hover:bg-muted">
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            }
          </div>
        </div>

        <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
          {isFiltering ? `${filtered.length} article${filtered.length === 1 ? '' : 's'} found` : 'All articles'}
        </p>

        {list.length === 0 ?
        <div className="mt-12 rounded-[24px] border border-dashed border-border px-6 py-20 text-center">
            <h2 className="text-2xl font-medium tracking-[-0.03em]">No articles match “{query || category}”</h2>
            <p className="mt-2 text-muted-foreground">Try another keyword or category.</p>
            <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('All');
            }}
            className="mt-6 rounded-xl border border-border px-4 py-2.5 text-sm font-medium hover:border-foreground">
            
              Reset filters
            </button>
          </div> :

        <motion.div layout className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {list.map((a, i) =>
            <motion.div
              key={a.slug}
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className={i % 3 === 1 ? 'lg:mt-16' : ''}>
              
                  <ArticleCard article={a} />
                </motion.div>
            )}
            </AnimatePresence>
          </motion.div>
        }
      </section>
    </>);

}