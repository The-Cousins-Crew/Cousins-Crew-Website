import { useEffect, useRef, useState } from 'react';
import { Theme } from '../utils/theme';

export type NavTone = 'dark' | 'light';
type NavState = {scrolled: boolean;hidden: boolean;tone: NavTone;};

const PROBE_Y = 44;

/** Tracks compact/hidden state by scroll direction and the tone of the section beneath the nav. */
export function useNavState(pathname: string, theme: Theme): NavState {
  const [state, setState] = useState<NavState>({ scrolled: false, hidden: false, tone: 'dark' });
  const lastY = useRef(0);
  const hiddenRef = useRef(false);

  useEffect(() => {
    let frame = 0;
    lastY.current = window.scrollY;

    const compute = () => {
      frame = 0;
      const y = window.scrollY;
      const threshold = pathname === '/' ? window.innerHeight * 0.7 : 40;
      const scrolled = y > threshold;
      const delta = y - lastY.current;
      let hidden = hiddenRef.current;
      if (y < window.innerHeight * 0.9) hidden = false;else
      if (delta > 6) hidden = true;else
      if (delta < -6) hidden = false;
      lastY.current = y;
      hiddenRef.current = hidden;

      let tone: NavTone = theme;
      document.querySelectorAll<HTMLElement>('[data-nav-theme]').forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= PROBE_Y && rect.bottom > PROBE_Y) {
          const value = section.dataset.navTheme;
          tone = value === 'dark' || value === 'light' ? value : theme;
        }
      });

      setState((prev) =>
      prev.scrolled === scrolled && prev.hidden === hidden && prev.tone === tone ? prev : { scrolled, hidden, tone }
      );
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(compute);
    };

    compute();
    const late = window.setTimeout(compute, 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.clearTimeout(late);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [pathname, theme]);

  return state;
}