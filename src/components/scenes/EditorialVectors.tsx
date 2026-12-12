import React from "react";

/**
 * Hand-drawn calligraphic green brush underline rendered beneath "Owais."
 * Exposed with stroke attributes so GSAP DrawSVGPlugin can animate it smoothly.
 */
export function BrushUnderline({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 420 44"
      fill="none"
      className={className}
      preserveAspectRatio="none"
    >
      <path
        data-draw-underline="primary"
        d="M8 28.5C108 17.5 256 12.5 410 19.5"
        stroke="#45983a"
        strokeWidth="7.5"
        strokeLinecap="round"
      />
      <path
        data-draw-underline="secondary"
        d="M118 31C212 24.5 310 22 396 25"
        stroke="#57aa4b"
        strokeWidth="3.4"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

/**
 * Minimal sage-green circular backdrop and a subtle continuous ivory studio
 * floor gradient so the mascot, chair, and desk share a real ground plane.
 */
export function Scene01Backdrop({
  circleRef,
}: {
  circleRef?: React.RefObject<HTMLDivElement | null>;
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Subtle studio floor plane gradient (no tiles/wood/clutter) */}
      <div
        className="absolute inset-x-0 bottom-0 h-[18dvh] bg-[linear-gradient(180deg,rgba(250,248,242,0)_0%,rgba(235,231,219,0.44)_36%,rgba(230,226,214,0.68)_100%)]"
      />

      {/* Soft sage-green circular backdrop */}
      <div
        ref={circleRef}
        data-scene-layer="sage-backdrop"
        className="absolute top-[59%] left-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 will-change-transform sm:top-[56%] sm:h-[390px] sm:w-[390px] lg:top-[44%] lg:left-[58.5%] lg:h-[min(58vh,540px)] lg:w-[min(58vh,540px)]"
      >
        <div className="h-full w-full rounded-full bg-[#c4deb8]/75" />
      </div>
    </div>
  );
}
