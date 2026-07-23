'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Soft glow that trails the mouse cursor.
 *
 * Performance note: the pointer position is written directly to the DOM
 * node via a ref inside a single requestAnimationFrame loop — we never call
 * setState on mousemove, so there are no per-move React re-renders (the main
 * cause of cursor-follow jank). Disabled on touch/coarse pointers and when
 * reduced motion is preferred.
 */
export function CursorGlow() {
  const [enabled, setEnabled] = useState(false);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (!fine || prefersReduced) return;

    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const node = glowRef.current;
    if (!node) return;

    let x = -200;
    let y = -200;
    let frame = 0;
    let dirty = false;

    const handleMove = (event: MouseEvent) => {
      x = event.clientX;
      y = event.clientY;
      dirty = true;
    };

    const render = () => {
      if (dirty) {
        node.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
        dirty = false;
      }
      frame = requestAnimationFrame(render);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    frame = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      cancelAnimationFrame(frame);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-30 h-64 w-64 rounded-full opacity-50 blur-3xl will-change-transform"
      style={{
        background:
          'radial-gradient(circle, hsl(var(--primary) / 0.12), transparent 70%)',
      }}
    />
  );
}
