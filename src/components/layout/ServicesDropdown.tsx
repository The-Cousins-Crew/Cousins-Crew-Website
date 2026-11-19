import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { services } from '../../data/services';

type ServicesDropdownProps = {onOpenChange?: (open: boolean) => void;};

export function ServicesDropdown({ onOpenChange }: ServicesDropdownProps) {
  const [open, setOpen] = useState(false);
  const [preview, setPreview] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();
  const isActive = pathname.startsWith('/services');

  useEffect(() => onOpenChange?.(open), [open, onOpenChange]);
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement;
      if (ref.current?.contains(target) || target.closest('[data-menu-safe]')) return;
      setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        btn.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        ref={btn}
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls="services-menu"
        onClick={() => setOpen((o) => !o)}
        className={`group relative flex items-center gap-1 rounded-md px-3 py-2 text-[13px] font-medium transition-opacity ${
        isActive || open ? 'opacity-100' : 'opacity-70 hover:opacity-100'}`
        }>
        
        Services
        <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
        {isActive && <span className="absolute -top-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-brand" aria-hidden="true" />}
      </button>

      <AnimatePresence>
        {open &&
        <motion.div
          key="services-menu-wrap"
          style={{ x: '-50%' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute left-1/2 top-full z-50 w-[min(640px,80vw)] pt-4">
          
            <motion.div
            id="services-menu"
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-5 gap-2 overflow-hidden rounded-2xl border border-border bg-popover p-2 text-popover-foreground shadow-2xl">
            
              <ul className="col-span-3 flex flex-col">
                {services.map((service, i) =>
              <li key={service.slug}>
                    <Link
                  to={`/services/${service.slug}`}
                  onMouseEnter={() => setPreview(i)}
                  onFocus={() => setPreview(i)}
                  className="group/item flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-muted focus-visible:bg-muted">
                  
                      <span className="mt-0.5 font-mono text-[11px] text-muted-foreground group-hover/item:text-brand-deep dark:group-hover/item:text-brand">
                        {service.number}
                      </span>
                      <span className="flex-1">
                        <span className="block text-sm font-medium">{service.title}</span>
                        <span className="block text-xs text-muted-foreground">{service.tagline}</span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 -translate-x-1 opacity-0 transition-all group-hover/item:translate-x-0 group-hover/item:opacity-100" aria-hidden="true" />
                    </Link>
                  </li>
              )}
                <li className="mt-1 border-t border-border pt-1">
                  <Link to="/services" className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-muted">
                    All services overview
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </li>
              </ul>
              <div className="relative col-span-2 overflow-hidden rounded-xl bg-ink">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.img
                  key={preview}
                  src={services[preview].image}
                  alt=""
                  initial={{ clipPath: 'inset(100% 0% 0% 0%)', scale: 1.15 }}
                  animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
                  className="absolute inset-0 h-full w-full object-cover" />
                
                </AnimatePresence>
                <div className="absolute inset-x-0 bottom-0 bg-black/55 p-3 text-white backdrop-blur-sm">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/70">Specialism {services[preview].number}</p>
                  <p className="text-sm font-medium">{services[preview].shortTitle}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        }
      </AnimatePresence>
    </div>);

}