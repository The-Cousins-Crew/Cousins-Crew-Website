import React, { useEffect } from 'react';
import { useLocation, useOutlet } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { refreshScroll } from '../../utils/gsap';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ScrollProgress } from './ScrollProgress';

export function SiteLayout() {
  const location = useLocation();
  const outlet = useOutlet();
  const reduce = useReducedMotion();

  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
    const onLoad = () => refreshScroll();
    window.addEventListener('load', onLoad);
    return () => window.removeEventListener('load', onLoad);
  }, []);

  return (
    <div className="min-h-screen bg-canvas p-2 md:p-3 lg:p-4">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-6 focus:z-[80] focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ink">
        
        Skip to content
      </a>
      <ScrollProgress />
      <Navbar />
      <div className="relative overflow-clip rounded-[20px] border border-frame bg-background md:rounded-[28px]">
        <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
          <motion.main
            id="main"
            key={location.pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: reduce ? 0 : 0.45, ease: 'easeOut' } }}
            exit={{ opacity: 0, transition: { duration: reduce ? 0 : 0.3, ease: 'easeIn' } }}
            onAnimationComplete={() => refreshScroll()}>
            
            {outlet}
          </motion.main>
        </AnimatePresence>
        <Footer />
      </div>
    </div>);

}