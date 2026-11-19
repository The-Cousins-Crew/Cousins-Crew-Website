import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FolderSearch } from 'lucide-react';
import { projects } from '../data/projects';
import { services } from '../data/services';
import { usePageTitle } from '../hooks/usePageTitle';
import { refreshScroll } from '../utils/gsap';
import { PageHeader } from '../components/shared/PageHeader';
import { ProjectCard } from '../components/work/ProjectCard';
import { ProjectInquiry } from '../components/shared/ProjectInquiry';
import { ArrowButton } from '../components/ui/ArrowButton';

const PAGE_SIZE = 4;
const layouts = [
{ span: 'lg:col-span-7', aspect: 'aspect-[4/3]', offset: '' },
{ span: 'lg:col-span-5', aspect: 'aspect-[4/5]', offset: 'lg:mt-28' },
{ span: 'lg:col-span-5', aspect: 'aspect-[4/5]', offset: '' },
{ span: 'lg:col-span-7', aspect: 'aspect-[4/3]', offset: 'lg:mt-28' }];


export function Projects() {
  usePageTitle('Work');
  const [filter, setFilter] = useState('all');
  const [visible, setVisible] = useState(PAGE_SIZE);

  const filters = [{ slug: 'all', label: 'All work' }, ...services.map((s) => ({ slug: s.slug, label: s.shortTitle }))];
  const catalog = projects.filter((p) => p.listed !== false);
  const filtered = filter === 'all' ? catalog : catalog.filter((p) => p.category === filter);
  const shown = filtered.slice(0, visible);

  useEffect(() => {
    const id = window.setTimeout(refreshScroll, 500);
    return () => window.clearTimeout(id);
  }, [filter, visible]);

  const countFor = (slug: string) => slug === 'all' ? catalog.length : catalog.filter((p) => p.category === slug).length;

  return (
    <>
      <PageHeader
        label="Work"
        aside="Sample case studies"
        title={['Work that', <span key="b">earns <em className="font-serif font-normal normal-case">attention.</em></span>]}
        intro="A selection of sample case studies showing how TCC approaches product design, websites, branding, e-commerce and content. Real client work will be added as it is approved for publication." />
      

      <section data-nav-theme="auto" aria-label="Projects" className="bg-background section-space text-foreground">
        <div className="no-scrollbar flex gap-2 overflow-x-auto border-y border-border py-4 md:flex-wrap" role="group" aria-label="Filter projects by category">
          {filters.map((f) => {
            const active = filter === f.slug;
            return (
              <button
                key={f.slug}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setFilter(f.slug);
                  setVisible(PAGE_SIZE);
                }}
                className={`relative shrink-0 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${active ? 'text-background' : 'text-foreground/70 hover:text-foreground'}`}>
                
                {active && <motion.span layoutId="project-filter" className="absolute inset-0 rounded-xl bg-foreground" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                <span className="relative">
                  {f.label}
                  <sup className="ml-1 font-mono text-[10px] opacity-60">{countFor(f.slug)}</sup>
                </span>
              </button>);

          })}
        </div>

        <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
          Showing {shown.length} of {filtered.length} project{filtered.length === 1 ? '' : 's'}
        </p>

        {filtered.length === 0 ?
        <div className="mt-16 flex flex-col items-center rounded-[24px] border border-dashed border-border px-6 py-20 text-center">
            <FolderSearch className="h-10 w-10 text-muted-foreground" aria-hidden="true" />
            <h2 className="mt-6 text-2xl font-medium tracking-[-0.03em]">No projects in this category yet</h2>
            <p className="mt-2 max-w-sm text-muted-foreground">We are preparing case studies for this specialism. Explore all work in the meantime.</p>
            <button type="button" onClick={() => setFilter('all')} className="mt-6 rounded-xl border border-border px-4 py-2.5 text-sm font-medium hover:border-foreground">
              Show all work
            </button>
          </div> :

        <motion.div layout className="mt-10 grid gap-x-8 gap-y-16 lg:grid-cols-12">
            <AnimatePresence mode="popLayout">
              {shown.map((project, i) => {
              const l = layouts[i % layouts.length];
              return (
                <motion.div
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className={`${l.span} ${l.offset}`}>
                  
                    <ProjectCard project={project} aspect={l.aspect} />
                  </motion.div>);

            })}
            </AnimatePresence>
          </motion.div>
        }

        {visible < filtered.length &&
        <div className="mt-20 flex justify-center">
            <ArrowButton onClick={() => setVisible((v) => v + PAGE_SIZE)} variant="outline">
              Load more projects
            </ArrowButton>
          </div>
        }
      </section>
      <ProjectInquiry />
    </>);

}