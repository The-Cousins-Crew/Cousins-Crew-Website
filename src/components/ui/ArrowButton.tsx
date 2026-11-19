import React, { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Loader2 } from 'lucide-react';

type Variant = 'dark' | 'light' | 'brand' | 'outline';

type ArrowButtonProps = {
  children: ReactNode;
  variant?: Variant;
  icon?: boolean;
  loading?: boolean;
  className?: string;
  to?: string;
  href?: string;
  type?: 'button' | 'submit';
  onClick?: () => void;
  disabled?: boolean;
  ariaLabel?: string;
};

const variants: Record<Variant, {root: string;circle: string;}> = {
  dark: { root: 'bg-ink text-white border border-white/10 hover:bg-black', circle: 'bg-white text-ink' },
  light: { root: 'bg-white text-ink border border-black/5 hover:bg-[#f2f0ea]', circle: 'bg-ink text-white' },
  brand: { root: 'bg-brand text-ink hover:bg-brand-soft', circle: 'bg-ink text-white' },
  outline: { root: 'border border-foreground/25 text-foreground hover:border-foreground', circle: 'bg-brand text-ink' }
};

export function ArrowButton({
  children,
  variant = 'dark',
  icon = true,
  loading = false,
  className = '',
  to,
  href,
  type = 'button',
  onClick,
  disabled,
  ariaLabel
}: ArrowButtonProps) {
  const v = variants[variant];
  const base = `group inline-flex items-center justify-between gap-4 rounded-full text-sm font-medium transition-[background-color,border-color,transform] duration-300 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-60 ${
  icon ? 'py-1.5 pl-5 pr-1.5' : 'px-6 py-3.5'} ${
  v.root} ${className}`;

  const content =
  <>
      <span>{children}</span>
      {icon &&
    <span className={`relative grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-full ${v.circle}`}>
          {loading ?
      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> :

      <>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-500 ease-out group-hover:-translate-y-6 group-hover:translate-x-6" aria-hidden="true" />
              <ArrowUpRight className="absolute h-4 w-4 -translate-x-6 translate-y-6 transition-transform duration-500 ease-out group-hover:translate-x-0 group-hover:translate-y-0" aria-hidden="true" />
            </>
      }
        </span>
    }
    </>;


  if (to) {
    return (
      <Link to={to} className={base} aria-label={ariaLabel}>
        {content}
      </Link>);

  }
  if (href) {
    return (
      <a href={href} className={base} aria-label={ariaLabel}>
        {content}
      </a>);

  }
  return (
    <button type={type} onClick={onClick} disabled={disabled || loading} className={base} aria-label={ariaLabel} aria-busy={loading}>
      {content}
    </button>);

}