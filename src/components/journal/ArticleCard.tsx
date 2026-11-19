import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { format } from 'date-fns';
import { Article } from '../../types/content';
import { ParallaxImage } from '../motion/ParallaxImage';

type ArticleCardProps = {article: Article;variant?: 'feature' | 'compact' | 'grid';};

export function ArticleCard({ article, variant = 'grid' }: ArticleCardProps) {
  const date = format(new Date(article.date), 'dd MMM yyyy');
  const isCompact = variant === 'compact';

  return (
    <article data-article-card className="h-full">
      <Link
        to={`/journal/${article.slug}`}
        className={`group flex h-full gap-5 rounded-[22px] ${isCompact ? 'flex-row items-start' : 'flex-col'}`}>
        
        <ParallaxImage
          src={article.image}
          alt=""
          className={`shrink-0 rounded-[18px] ${
          variant === 'feature' ? 'aspect-[4/3] w-full' : isCompact ? 'aspect-square w-32 sm:w-44' : 'aspect-[3/2] w-full'}`
          }
          speed={isCompact ? 0 : 6}
          hoverScale
          reveal={isCompact ? 'left' : 'up'} />
        
        <div className="flex flex-1 flex-col">
          <div data-article-meta className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
            <span className="text-brand-deep dark:text-brand">{article.category}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={article.date}>{date}</time>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>
          <h3
            className={`mt-3 font-medium tracking-[-0.03em] transition-colors group-hover:text-brand-deep dark:group-hover:text-brand ${
            variant === 'feature' ? 'text-3xl md:text-4xl' : 'text-xl md:text-2xl'}`
            }>
            
            {article.title}
          </h3>
          {!isCompact && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{article.excerpt}</p>}
          <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium">
            Read article
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>);

}