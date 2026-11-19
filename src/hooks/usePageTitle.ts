import { useEffect } from 'react';

export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = title ? `${title} — TCC · The Cousins Crew` : 'TCC · The Cousins Crew';
  }, [title]);
}