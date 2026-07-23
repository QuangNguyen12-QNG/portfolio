'use client';

/**
 * Decorative background: two large blurred color blobs plus a subtle grid.
 *
 * Performance note: the blobs are intentionally STATIC. Animating huge
 * `blur-3xl` elements forces the compositor to repaint a large blurred
 * surface every frame, which is a common cause of scroll jank. A fixed
 * gradient looks essentially identical while costing nothing per frame.
 */
export function AnimatedBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Base gradient tint */}
      <div className="absolute inset-0 bg-background" />

      {/* Static color blobs */}
      <div className="absolute -left-24 top-[-10%] h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle_at_center,hsl(var(--primary)/0.16),transparent_60%)] blur-3xl" />
      <div className="absolute -right-24 top-1/3 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle_at_center,hsl(var(--accent)/0.14),transparent_60%)] blur-3xl" />

      {/* Faint grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border)/0.4)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.4)_1px,transparent_1px)] bg-[size:64px_64px] opacity-[0.15] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
    </div>
  );
}
