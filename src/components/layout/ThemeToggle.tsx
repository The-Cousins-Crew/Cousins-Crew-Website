import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

type ThemeToggleProps = {className?: string;showLabel?: boolean;};

export function ThemeToggle({ className = '', showLabel = false }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      data-menu-safe
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
      title={`Switch to ${isDark ? 'light' : 'dark'} theme`}
      className={`group inline-flex h-10 items-center gap-2 rounded-full border transition-colors duration-300 ${
      showLabel ? 'px-4' : 'w-10 justify-center'} ${
      className}`}>
      
      <span className="relative grid h-4 w-4 place-items-center overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={theme}
            initial={{ y: -18, rotate: -90, opacity: 0 }}
            animate={{ y: 0, rotate: 0, opacity: 1 }}
            exit={{ y: 18, rotate: 90, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="absolute">
            
            {isDark ? <Moon className="h-4 w-4" aria-hidden="true" /> : <Sun className="h-4 w-4" aria-hidden="true" />}
          </motion.span>
        </AnimatePresence>
      </span>
      {showLabel && <span className="text-sm font-medium">{isDark ? 'Dark' : 'Light'} theme</span>}
    </button>);

}