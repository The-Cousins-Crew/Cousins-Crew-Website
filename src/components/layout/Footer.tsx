import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { contactDetails, legalLinks, navLinks, socialLinks } from '../../data/navigation';
import { services } from '../../data/services';
import { gsap, useGSAP, MOTION_OK } from '../../utils/gsap';
import { Logo } from '../ui/Logo';
import { SparkMark } from '../ui/SparkMark';

const linkClass =
'group inline-flex items-center gap-1.5 py-1 text-sm text-foreground/75 transition-colors hover:text-foreground focus-visible:text-foreground';

export function Footer() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from('[data-footer-col]', {
          y: 40,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.08,
          scrollTrigger: { trigger: ref.current, start: 'top 92%', once: true }
        });
        gsap.fromTo(
          '[data-footer-word]',
          { yPercent: 70 },
          { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '[data-footer-word]', start: 'top bottom', end: 'bottom bottom', scrub: true } }
        );
      });
    },
    { scope: ref }
  );

  return (
    <footer ref={ref} data-nav-theme="auto" className="relative overflow-hidden border-t border-border bg-background section-space text-foreground">
      <div className="grid gap-12 lg:grid-cols-12">
        <div data-footer-col className="lg:col-span-4">
          <Link to="/" className="inline-block" aria-label="TCC home">
            <Logo className="h-14 sm:h-16" />
          </Link>
          <p className="mt-6 max-w-sm font-serif text-3xl leading-tight">
            Different minds. <em className="text-brand-deep dark:text-brand">One spark.</em>
          </p>
          <a href={`mailto:${contactDetails.email}`} className="mt-6 inline-flex max-w-full items-center gap-2 break-all border-b border-foreground/30 pb-1 text-sm hover:border-foreground">
            {contactDetails.email}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <p className="mt-2 text-xs text-muted-foreground">{contactDetails.emailNote}</p>
        </div>

        <nav data-footer-col aria-label="Footer" className="lg:col-span-2">
          <h2 className="mb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">Navigate</h2>
          <ul>
            {navLinks.map((l) =>
            <li key={l.to}>
                <Link to={l.to} className={linkClass}>
                  <span className="h-px w-0 bg-brand transition-all duration-300 group-hover:w-3" aria-hidden="true" />
                  {l.label}
                </Link>
              </li>
            )}
          </ul>
        </nav>

        <div data-footer-col className="lg:col-span-3">
          <h2 className="mb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">Services</h2>
          <ul>
            {services.map((s) =>
            <li key={s.slug}>
                <Link to={`/services/${s.slug}`} className={linkClass}>
                  <span className="h-px w-0 bg-brand transition-all duration-300 group-hover:w-3" aria-hidden="true" />
                  {s.title}
                </Link>
              </li>
            )}
          </ul>
        </div>

        <div data-footer-col className="lg:col-span-3">
          <h2 className="mb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">Social</h2>
          <ul>
            {socialLinks.map((s) =>
            <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className={linkClass}>
                  {s.label}
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </a>
              </li>
            )}
          </ul>
          <p className="mt-3 text-xs text-muted-foreground">Profile links to be connected to verified TCC handles.</p>
        </div>
      </div>

      <div className="relative mt-20 overflow-hidden" aria-hidden="true">
        <p data-footer-word className="flex items-center justify-between gap-2 font-heading text-[clamp(4.5rem,23vw,16rem)] font-semibold leading-[0.78] tracking-[-0.07em]">
          <span>TCC</span>
          <SparkMark className="h-[0.62em] w-[0.62em] animate-spin-slow text-brand" />
        </p>
      </div>

      <div className="flex flex-col gap-4 border-t border-border py-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} The Cousins Crew. All rights reserved.</p>
        <div className="flex flex-wrap items-center gap-5">
          {legalLinks.map((l) =>
          <Link key={l.to} to={l.to} className="hover:text-foreground">
              {l.label}
            </Link>
          )}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 hover:text-foreground">
            
            Back to top <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>);

}