'use client';

import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const moveMouse = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      dot.style.translate = `${e.clientX}px ${e.clientY}px`;
    };

    let rafId: number;
    const animateRing = () => {
      ringPos.current.x += (mouseRef.current.x - ringPos.current.x) * 0.12;
      ringPos.current.y += (mouseRef.current.y - ringPos.current.y) * 0.12;
      ring.style.translate = `${ringPos.current.x}px ${ringPos.current.y}px`;
      rafId = requestAnimationFrame(animateRing);
    };
    animateRing();

    const interactiveSelector = 'a, button, [data-cursor]';
    const handleMouseOver = (event: MouseEvent) => {
      if ((event.target as Element | null)?.closest(interactiveSelector)) {
        document.body.classList.add('cursor-hover');
      }
    };
    const handleMouseOut = (event: MouseEvent) => {
      const fromInteractive = (event.target as Element | null)?.closest(interactiveSelector);
      const toInteractive = (event.relatedTarget as Element | null)?.closest?.(interactiveSelector);
      if (fromInteractive && !toInteractive) document.body.classList.remove('cursor-hover');
    };

    document.addEventListener('mousemove', moveMouse);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    return () => {
      document.removeEventListener('mousemove', moveMouse);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
      cancelAnimationFrame(rafId);
      document.body.classList.remove('cursor-hover');
    };
  }, []);

  return (
    <div className="cursor" aria-hidden="true">
      <div ref={dotRef} className="cursor-dot absolute" style={{ willChange: 'translate' }} />
      <div ref={ringRef} className="cursor-ring absolute" style={{ willChange: 'translate' }} />
    </div>
  );
}
