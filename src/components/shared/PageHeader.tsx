import React, { ReactNode } from 'react';
import { ParallaxImage } from '../motion/ParallaxImage';
import { Reveal } from '../motion/Reveal';
import { RevealText } from '../motion/RevealText';
import { SectionLabel } from '../ui/SectionLabel';

type PageHeaderProps = {
  label: string;
  aside?: ReactNode;
  title: ReactNode[];
  titleLineClassNames?: string[];
  intro?: string;
  image?: string;
  imageAlt?: string;
  children?: ReactNode;
};

export function PageHeader({ label, aside, title, titleLineClassNames, intro, image, imageAlt = '', children }: PageHeaderProps) {
  return (
    <section data-nav-theme="auto" className="bg-background section-space text-foreground">
      <Reveal direction="fade">
        <SectionLabel label={label} aside={aside} />
      </Reveal>
      <RevealText
        as="h1"
        mode="load"
        delay={0.35}
        lines={title}
        lineClassNames={titleLineClassNames}
        className="mt-10 font-heading text-[clamp(2.8rem,9vw,9.5rem)] font-medium uppercase leading-[0.88] tracking-[-0.06em]" />
      
      {(intro || children) &&
      <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {intro &&
        <Reveal direction="right" delay={0.5} className="lg:col-span-5 lg:col-start-8">
              <p className="text-lg leading-relaxed text-muted-foreground md:text-xl">{intro}</p>
            </Reveal>
        }
          {children}
        </div>
      }
      {image &&
      <ParallaxImage
        src={image}
        alt={imageAlt}
        eager
        className="mt-14 aspect-[4/3] rounded-[24px] md:aspect-[21/9]"
        speed={8}
        revealStart="top 98%" />

      }
    </section>);

}