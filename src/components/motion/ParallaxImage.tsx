import React, { ReactNode, useRef } from 'react';
import { gsap, useGSAP, MOTION_OK } from '../../utils/gsap';

type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'none';

type ParallaxImageProps = {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  speed?: number;
  reveal?: RevealDirection;
  revealStart?: string;
  focal?: boolean;
  hoverScale?: boolean;
  eager?: boolean;
  children?: ReactNode;
};

const clipFrom: Record<Exclude<RevealDirection, 'none'>, string> = {
  up: 'inset(100% 0% 0% 0%)',
  down: 'inset(0% 0% 100% 0%)',
  left: 'inset(0% 100% 0% 0%)',
  right: 'inset(0% 0% 0% 100%)'
};

/** Image with clip-mask reveal, scroll parallax, optional pointer focal shift and hover scale. */
export function ParallaxImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  speed = 7,
  reveal = 'up',
  revealStart = 'top 88%',
  focal = false,
  hoverScale = false,
  eager = false,
  children
}: ParallaxImageProps) {
  const wrap = useRef<HTMLDivElement>(null);
  const focalRef = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        if (!wrap.current || !img.current) return;
        if (reveal !== 'none') {
          const tl = gsap.timeline({
            scrollTrigger: { trigger: wrap.current, start: revealStart, toggleActions: 'play none play reverse' }
          });
          tl.fromTo(
            wrap.current,
            { clipPath: clipFrom[reveal] },
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.25, ease: 'expo.inOut' }
          ).from(img.current, { scale: 1.3, duration: 1.6, ease: 'expo.out' }, 0.1);
        }
        if (speed) {
          gsap.fromTo(
            img.current,
            { yPercent: -speed },
            {
              yPercent: speed,
              ease: 'none',
              scrollTrigger: { trigger: wrap.current, start: 'top bottom', end: 'bottom top', scrub: true }
            }
          );
        }
      });
    },
    { scope: wrap }
  );

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!focal || e.pointerType !== 'mouse' || !wrap.current || !focalRef.current) return;
    const r = wrap.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(focalRef.current, { x: -x * 18, y: -y * 18, duration: 0.8, ease: 'power3.out' });
  };

  const onLeave = () => {
    if (focal && focalRef.current) gsap.to(focalRef.current, { x: 0, y: 0, duration: 0.9, ease: 'power3.out' });
  };

  return (
    <div ref={wrap} className={`relative overflow-hidden bg-neutral-900 ${className}`} onPointerMove={onMove} onPointerLeave={onLeave}>
      <div className={`absolute inset-0 transition-transform duration-[900ms] ease-out ${hoverScale ? 'group-hover:scale-[1.06] group-focus-visible:scale-[1.06]' : ''}`}>
        <div ref={focalRef} className={`absolute inset-0 ${focal ? 'scale-[1.06]' : ''}`}>
          <img
            ref={img}
            src={src}
            alt={alt}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            className={`absolute left-0 w-full object-cover will-change-transform ${speed ? '-top-[10%] h-[120%]' : 'top-0 h-full'} ${imgClassName}`} />
          
        </div>
      </div>
      {children}
    </div>);

}