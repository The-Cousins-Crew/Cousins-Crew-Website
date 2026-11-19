import React, { RefObject, useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, X } from 'lucide-react';
import { navLinks } from '../../data/navigation';
import { services } from '../../data/services';
import { Logo } from '../ui/Logo';
import { ArrowButton } from '../ui/ArrowButton';
import { ThemeToggle } from './ThemeToggle';

type MobileMenuProps = {open: boolean;onClose: () => void;returnFocusRef: RefObject<HTMLButtonElement>;};

export function MobileMenu({ open, onClose, returnFocusRef }: MobileMenuProps) {
  const panel = useRef<HTMLDivElement>(null);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => panel.current?.querySelector<HTMLElement>('a, button')?.focus(), 60);
    const returnTarget = returnFocusRef.current;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab' && panel.current) {
        const focusables = Array.from(panel.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'));
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', onKey);
      returnTarget?.focus();
    };
  }, [open, onClose, returnFocusRef]);

  return (
    <AnimatePresence>
      {open &&
      <motion.div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        initial={{ clipPath: 'inset(0% 0% 100% 0% round 20px)' }}
        animate={{ clipPath: 'inset(0% 0% 0% 0% round 20px)' }}
        exit={{ clipPath: 'inset(0% 0% 100% 0% round 20px)' }}
        transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        className="fixed inset-2 z-[65] flex flex-col overflow-y-auto rounded-[20px] border border-frame bg-background px-5 pb-6 pt-4 text-foreground lg:hidden">
        
          <div className="flex items-center justify-between">
            <Link to="/" onClick={onClose} className="inline-block" aria-label="TCC home">
              <Logo className="h-9" />
            </Link>
            <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="grid h-11 w-11 place-items-center rounded-full border border-border">
            
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile" className="mt-10 flex-1">
            <ul className="flex flex-col">
              {navLinks.map((link, i) =>
            <motion.li
              key={link.to}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 + i * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="border-b border-border">
              
                  {link.label === 'Services' ?
              <div>
                      <button
                  type="button"
                  onClick={() => setServicesOpen((o) => !o)}
                  aria-expanded={servicesOpen}
                  className="flex w-full items-center justify-between py-3 text-left text-4xl font-medium tracking-[-0.04em]">
                  
                        Services
                        <ChevronDown className={`h-6 w-6 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                      </button>
                      <AnimatePresence initial={false}>
                        {servicesOpen &&
                  <motion.ul
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden">
                    
                            <li>
                              <Link to="/services" onClick={onClose} className="block py-2 text-base text-muted-foreground">
                                All services
                              </Link>
                            </li>
                            {services.map((s) =>
                    <li key={s.slug}>
                                <Link to={`/services/${s.slug}`} onClick={onClose} className="flex gap-3 py-2 text-base">
                                  <span className="font-mono text-xs text-muted-foreground">{s.number}</span>
                                  {s.title}
                                </Link>
                              </li>
                    )}
                            <li className="h-3" aria-hidden="true" />
                          </motion.ul>
                  }
                      </AnimatePresence>
                    </div> :

              <NavLink
                to={link.to}
                end={link.to === '/'}
                onClick={onClose}
                className={({ isActive }) =>
                `flex items-center justify-between py-3 text-4xl font-medium tracking-[-0.04em] ${isActive ? 'text-foreground' : 'text-foreground/60'}`
                }>
                
                      {({ isActive }) =>
                <>
                          {link.label}
                          {isActive && <span className="h-2 w-2 rounded-full bg-brand" aria-hidden="true" />}
                        </>
                }
                    </NavLink>
              }
                </motion.li>
            )}
            </ul>
          </nav>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
            <ThemeToggle showLabel className="border-border" />
            <ArrowButton to="/contact" variant="brand">
              Start a Project
            </ArrowButton>
          </div>
        </motion.div>
      }
    </AnimatePresence>);

}