import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Menu } from 'lucide-react';
import { navLinks } from '../../data/navigation';
import { useTheme } from '../../contexts/ThemeContext';
import { useNavState } from '../../hooks/useNavState';
import { Logo } from '../ui/Logo';
import { StudioClock } from '../ui/StudioClock';
import { ServicesDropdown } from './ServicesDropdown';
import { MobileMenu } from './MobileMenu';
import { ThemeToggle } from './ThemeToggle';

const container = { hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.35 } } };
const item = {
  hidden: { opacity: 0, y: -14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};
const logoItem = {
  hidden: { opacity: 0, scale: 0.6, rotate: -90 },
  show: { opacity: 1, scale: 1, rotate: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

export function Navbar() {
  const { pathname } = useLocation();
  const { theme } = useTheme();
  const { scrolled, hidden, tone } = useNavState(pathname, theme);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => setMobileOpen(false), [pathname]);
  const closeMobile = useCallback(() => setMobileOpen(false), []);

  const dark = tone === 'dark';
  const surface = scrolled ?
  dark ?
  'border-white/10 bg-black/70 text-white backdrop-blur-xl shadow-[0_18px_50px_-24px_rgba(0,0,0,0.8)]' :
  'border-black/10 bg-white/80 text-ink backdrop-blur-xl shadow-[0_18px_50px_-28px_rgba(0,0,0,0.35)]' :
  `border-transparent bg-transparent ${dark ? 'text-white' : 'text-ink'}`;
  const pill = dark ? 'bg-white text-ink' : 'bg-ink text-white';
  const isHidden = hidden && !dropdownOpen && !mobileOpen;

  return (
    <>
      <header
        className={`section-mx fixed left-2 right-2 top-2 z-50 pt-3 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:left-3 md:right-3 md:top-3 lg:left-4 lg:right-4 lg:top-4 ${
        isHidden ? '-translate-y-[160%]' : 'translate-y-0'}`
        }>
        
        <motion.nav
          aria-label="Primary"
          variants={container}
          initial={reduce ? false : 'hidden'}
          animate="show"
          className={`mx-auto flex items-center justify-between gap-4 rounded-[22px] border px-4 py-2.5 transition-[background-color,border-color,color,max-width,box-shadow] duration-500 md:px-5 ${surface} ${
          scrolled ? 'max-w-[1180px]' : 'max-w-none'}`
          }>
          
          <div className="flex items-center gap-2 lg:gap-4">
            <motion.div variants={logoItem} className="flex items-center gap-2">
              <Link to="/" aria-label="TCC — The Cousins Crew, home" className="rounded-md">
                <Logo surface={dark ? 'dark' : 'light'} className="h-11 sm:h-12" />
              </Link>
              <button
                ref={menuBtn}
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                aria-expanded={mobileOpen}
                className={`grid h-8 w-8 place-items-center rounded-full lg:hidden ${dark ? 'bg-white/15' : 'bg-black/10'}`}>
                
                <Menu className="h-4 w-4" aria-hidden="true" />
              </button>
            </motion.div>

            <ul className="hidden items-center lg:flex">
              {navLinks.map((link) =>
              <motion.li key={link.to} variants={item}>
                  {link.label === 'Services' ?
                <ServicesDropdown onOpenChange={setDropdownOpen} /> :

                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                  `group relative block rounded-md px-3 py-2 text-[13px] font-medium transition-opacity ${
                  isActive ? 'opacity-100' : 'opacity-70 hover:opacity-100'}`

                  }>
                  
                      {({ isActive }) =>
                  <>
                          {link.label}
                          <span
                      aria-hidden="true"
                      className={`absolute bottom-1 left-3 right-3 h-px origin-left bg-current transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`
                      } />
                    
                          {isActive && <span aria-hidden="true" className="absolute -top-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-brand" />}
                        </>
                  }
                    </NavLink>
                }
                </motion.li>
              )}
            </ul>
          </div>

          <motion.div
            variants={item}
            className={`hidden shrink-0 transition-opacity duration-500 2xl:block ${scrolled ? 'pointer-events-none w-0 overflow-hidden opacity-0' : 'opacity-100'}`}>
            
            <StudioClock />
          </motion.div>

          <div className="flex items-center gap-2">
            <motion.div variants={item}>
              <ThemeToggle className={dark ? 'border-white/25 hover:bg-white/10' : 'border-black/20 hover:bg-black/5'} />
            </motion.div>
            <motion.div variants={item} className="hidden sm:block">
              <Link
                to="/contact"
                className={`group flex items-center gap-3 rounded-full py-1 pl-4 pr-1 text-[13px] font-medium transition-colors duration-500 ${pill}`}>
                
                Start a Project
                <span className="grid h-8 w-8 place-items-center rounded-full bg-brand text-ink transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            </motion.div>
          </div>
        </motion.nav>
      </header>
      <MobileMenu open={mobileOpen} onClose={closeMobile} returnFocusRef={menuBtn} />
    </>);

}