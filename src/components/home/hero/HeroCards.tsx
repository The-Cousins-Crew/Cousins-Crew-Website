import React from 'react';
import { heroCards } from '../../../data/home';
import { SparkMark } from '../../ui/SparkMark';

const sizes: Record<string, string> = {
  portrait: 'h-40 w-32 lg:h-44 lg:w-36 xl:h-56 xl:w-44',
  square: 'mb-4 h-32 w-32 lg:h-36 lg:w-36 xl:mb-5 xl:h-40 xl:w-40'
};

export function HeroCards() {
  return (
    <ul className="flex items-end gap-3" aria-label="Featured disciplines">
      {heroCards.map((card, i) =>
      <li key={card.id} data-hero-card data-speed={card.speed} className={`shrink-0 ${sizes[card.size]}`}>
          <figure
          data-hero-card-inner
          className="group relative h-full w-full overflow-hidden rounded-[18px] border border-white/10 bg-ink shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)]">
          
            <img
            src={card.image}
            alt={card.alt}
            loading="eager"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110" />
          
            <div className="absolute inset-0 bg-black/20 transition-colors duration-500 group-hover:bg-black/5" />
            <span className="absolute left-3 top-3 rounded-md bg-black/40 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-white/90 backdrop-blur">
              {card.label}
            </span>
            {i === 0 && <SparkMark className="absolute left-1/2 top-[38%] h-7 w-7 -translate-x-1/2 text-white" />}
            <figcaption className="absolute inset-x-3 bottom-3 text-[11px] leading-tight text-white">{card.caption}</figcaption>
          </figure>
        </li>
      )}
    </ul>);

}