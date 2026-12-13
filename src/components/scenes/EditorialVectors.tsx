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
 * Shared textured, multi-stop sage gradient circle so the backdrop feels alive
 * like fine Japanese manga print paper under upper-left studio lighting.
 */
export function SageCircleSurface({
  uid,
  className = "",
  entranceAttr,
}: {
  uid: string;
  className?: string;
  entranceAttr?: boolean;
}) {
  const filterId = `sage-paper-grain-${uid}`;
  const clipId = `sage-circle-clip-${uid}`;
  const gradId = `sage-radial-grad-${uid}`;
  const sheenId = `sage-sheen-grad-${uid}`;

  return (
    <div
      {...(entranceAttr ? { "data-sage-entrance": "" } : {})}
      className={`relative h-full w-full overflow-hidden rounded-full shadow-[0_22px_56px_rgba(44,73,38,0.14)] ring-1 ring-inset ring-[#fbf8ec]/65 ${className}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 400 400"
        className="block h-full w-full"
      >
        <defs>
          <clipPath id={clipId}>
            <circle cx="200" cy="200" r="200" />
          </clipPath>
          {/* Directional sunlit botanical sage-to-forest gradient */}
          <linearGradient
            id={gradId}
            x1="14%"
            y1="10%"
            x2="86%"
            y2="90%"
          >
            <stop offset="0%" stopColor="#ebf4d6" />
            <stop offset="28%" stopColor="#c9e4b2" />
            <stop offset="62%" stopColor="#8ec07a" />
            <stop offset="100%" stopColor="#4f8848" />
          </linearGradient>
          {/* Upper-left warm studio sheen + subtle lower-right depth */}
          <radialGradient id={sheenId} cx="28%" cy="22%" r="72%">
            <stop offset="0%" stopColor="#fcf9e6" stopOpacity="0.48" />
            <stop offset="45%" stopColor="#d7ecc3" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#2c5328" stopOpacity="0.18" />
          </radialGradient>
          <filter id={filterId} x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.72"
              numOctaves="3"
              seed="7"
              result="noise"
            />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0.24  0 0 0 0 0.36  0 0 0 0 0.20  0 0 0 0.19 0"
            />
          </filter>
        </defs>

        <g clipPath={`url(#${clipId})`}>
          {/* Base luminous multi-stop sage gradient */}
          <circle cx="200" cy="200" r="200" fill={`url(#${gradId})`} />
          {/* Secondary studio depth wash */}
          <circle cx="200" cy="200" r="200" fill={`url(#${sheenId})`} />
          {/* Subtle organic editorial arcs */}
          <circle
            cx="164"
            cy="152"
            r="142"
            fill="none"
            stroke="#f5faf1"
            strokeOpacity="0.34"
            strokeWidth="1.2"
          />
          <circle
            cx="236"
            cy="240"
            r="166"
            fill="none"
            stroke="#598a47"
            strokeOpacity="0.14"
            strokeWidth="1.4"
          />
          {/* Fine paper grain texture clipped inside circle */}
          <rect
            x="0"
            y="0"
            width="400"
            height="400"
            filter={`url(#${filterId})`}
          />
        </g>
      </svg>
    </div>
  );
}

/**
 * Photorealistic shallow-DOF botanical leaves anchored at the top-left (above "a")
 * and bottom-left (foreground bokeh below "O") so sharp focus stays locked on
 * the hero typography and mascot.
 */
export function BotanicalCornerAccents({
  leavesRef,
}: {
  leavesRef?: React.RefObject<HTMLDivElement | null>;
}) {
  return (
    <div
      ref={leavesRef}
      data-scene-layer="botanical-leaves"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-25 overflow-hidden select-none"
    >
      {/* Top-left hanging ficus foliage bleeding cleanly past top/left edges */}
      <div
        data-botanical-entrance="top"
        className="absolute -top-4 -left-4 w-[clamp(175px,32vw,475px)] motion-safe:opacity-0 will-change-transform"
      >
        <img
          src="/assets/scene-01/leaves-top-left.webp"
          alt=""
          width={867}
          height={515}
          fetchPriority="high"
          className="animate-leaf-sway-top block h-auto w-full object-contain"
        />
      </div>

      {/* Bottom-left foreground bokeh foliage bleeding cleanly past bottom/left edges */}
      <div
        data-botanical-entrance="bottom"
        className="absolute -bottom-4 -left-4 hidden w-[clamp(220px,29vw,445px)] sm:block motion-safe:opacity-0 will-change-transform"
      >
        <img
          src="/assets/scene-01/leaves-bottom-left.webp"
          alt=""
          width={947}
          height={659}
          fetchPriority="high"
          className="animate-leaf-sway-bottom block h-auto w-full object-contain"
        />
      </div>
    </div>
  );
}

export function AiChipMascot({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Top & bottom silicon pins */}
      <path
        d="M23 6v6M32 6v6M41 6v6M23 52v6M32 52v6M41 52v6M6 23h6M6 32h6M6 41h6M52 23h6M52 32h6M52 41h6"
        stroke="#141414"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Outer manga ink chip body */}
      <rect
        x="12"
        y="12"
        width="40"
        height="40"
        rx="10"
        fill="#fbf8ec"
        stroke="#141414"
        strokeWidth="2.4"
      />
      {/* Sage green inner core */}
      <rect
        x="17"
        y="17"
        width="30"
        height="30"
        rx="6"
        fill="#c9e4b2"
        stroke="#141414"
        strokeWidth="1.8"
      />
      {/* Cute mascot eyes + smile */}
      <path
        d="M24 30.5c1-2 3-2 4 0"
        stroke="#141414"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <circle cx="38.5" cy="30" r="1.9" fill="#141414" />
      <path
        d="M29.5 34.5c1.3 1.4 3.7 1.4 5 0"
        stroke="#141414"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      {/* Tiny brush-green AI forehead spark */}
      <path
        d="M32 20.5l1.2 2.4 2.4 1.1-2.4 1.1-1.2 2.4-1.1-2.4-2.4-1.1 2.4-1.1 1.1-2.4z"
        fill="#45983a"
      />
    </svg>
  );
}

export function BezierPenNib({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Curved Bezier tangent path & square anchor handles */}
      <path
        d="M12 18c11-9 29-9 40 0"
        stroke="#45983a"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="3 3"
      />
      <rect
        x="9"
        y="15"
        width="6.5"
        height="6.5"
        rx="1.5"
        fill="#c9e4b2"
        stroke="#141414"
        strokeWidth="1.8"
      />
      <rect
        x="48.5"
        y="15"
        width="6.5"
        height="6.5"
        rx="1.5"
        fill="#c9e4b2"
        stroke="#141414"
        strokeWidth="1.8"
      />
      {/* Manga-ink designer pen nib */}
      <path
        d="M32 16l13 20-5.5 14h-15L19 36l13-20z"
        fill="#fbf8ec"
        stroke="#141414"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <path
        d="M32 16v14"
        stroke="#141414"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="32" cy="33" r="3" fill="#45983a" stroke="#141414" strokeWidth="1.8" />
      <rect
        x="23.5"
        y="50"
        width="17"
        height="6"
        rx="2"
        fill="#8ec07a"
        stroke="#141414"
        strokeWidth="2.1"
      />
    </svg>
  );
}

export function CodeTagChip({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Top & bottom micro chip pins */}
      <path
        d="M22 11v5M32 11v5M42 11v5M22 48v5M32 48v5M42 48v5"
        stroke="#141414"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <rect
        x="10"
        y="16"
        width="44"
        height="32"
        rx="9"
        fill="#fbf8ec"
        stroke="#141414"
        strokeWidth="2.3"
      />
      <rect
        x="15"
        y="21"
        width="34"
        height="22"
        rx="5"
        fill="#191c18"
      />
      {/* Hand-inked </> glyph matching desk laptop */}
      <path
        d="M26 28l-4.5 4 4.5 4M38 28l4.5 4-4.5 4M34 26.5l-4 11"
        stroke="#c9e4b2"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function AiPromptSpark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 56 56"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M26 7c1.6 10.2 6.8 15.4 17 17-10.2 1.6-15.4 6.8-17 17-1.6-10.2-6.8-15.4-17-17 10.2-1.6 15.4-6.8 17-17z"
        fill="#c9e4b2"
        stroke="#141414"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <circle cx="43" cy="13" r="3.4" fill="#45983a" stroke="#141414" strokeWidth="1.8" />
      <circle cx="41" cy="40" r="2.2" fill="#fbf8ec" stroke="#141414" strokeWidth="1.7" />
    </svg>
  );
}

export function UiSwatchCard({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="10"
        y="12"
        width="44"
        height="40"
        rx="8"
        fill="#fbf8ec"
        stroke="#141414"
        strokeWidth="2.3"
      />
      <path
        d="M11 22h42"
        stroke="#141414"
        strokeWidth="1.8"
      />
      <circle cx="17" cy="17" r="1.6" fill="#45983a" />
      <circle cx="22.5" cy="17" r="1.6" fill="#8ec07a" />
      <circle cx="24" cy="36" r="6.5" fill="#c9e4b2" stroke="#141414" strokeWidth="1.8" />
      <path
        d="M35 32h12M35 38h9M35 43h11"
        stroke="#141414"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function DesignerCursor({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 56 56"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M15 11l26 14-11.5 3.6L25 41 15 11z"
        fill="#fbf8ec"
        stroke="#141414"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <circle cx="38" cy="37" r="4.5" fill="#8ec07a" stroke="#141414" strokeWidth="1.8" />
      <path
        d="M10 17l-3-2M12 10l-1-3"
        stroke="#45983a"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Scene 02 atmospheric depth: subtle afternoon window light & leaf-dapple
 * shadow across the upper-right wall, shallow-DOF botanical leaves framing
 * the right corners, and small manga-ink AI chip & design charms floating lightly.
 */
export function Scene02Atmosphere({
  atmosphereRef,
  isStaticFallback = false,
}: {
  atmosphereRef?: React.RefObject<HTMLDivElement | null>;
  isStaticFallback?: boolean;
}) {
  return (
    <div
      ref={atmosphereRef}
      data-scene-layer="about-atmosphere"
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${
        isStaticFallback ? "z-0" : "invisible z-25 opacity-0"
      }`}
    >
      {/* Subtle diagonal afternoon studio light + soft botanical wall dapple (upper-right) */}
      <div
        className="absolute -top-[14%] right-[-8%] h-[68vh] w-[54vw] max-w-[760px] -rotate-[22deg] rounded-full bg-[radial-gradient(ellipse_at_45%_38%,rgba(255,250,224,0.44)_0%,rgba(255,250,224,0)_68%)] blur-2xl"
      />
      <div
        className="absolute top-[6%] right-[4%] h-[36vh] w-[30vw] max-w-[420px] -rotate-[18deg] opacity-[0.065] blur-[22px]"
        style={{
          background:
            "radial-gradient(ellipse at 32% 35%, #2c4926 0%, transparent 56%), radial-gradient(ellipse at 68% 58%, #3c5c2e 0%, transparent 52%)",
        }}
      />

      {/* Small manga-ink AI chips & designer charms drifting gently in Scene 02 */}
      {isStaticFallback ? (
        <>
          <div className="absolute top-[13.5%] left-[5%] w-9 opacity-90 drop-shadow-[0_6px_10px_rgba(44,73,38,0.12)]">
            <AiChipMascot className="animate-charm-float-a block h-auto w-full" />
          </div>
          <div className="absolute top-[15%] right-[6%] w-8 opacity-85 drop-shadow-[0_6px_10px_rgba(44,73,38,0.12)]">
            <BezierPenNib className="animate-charm-float-b block h-auto w-full" />
          </div>
          <div className="absolute top-[41.5%] right-[7%] w-8 opacity-85 drop-shadow-[0_6px_10px_rgba(44,73,38,0.12)]">
            <CodeTagChip className="animate-charm-float-c block h-auto w-full" />
          </div>
        </>
      ) : (
        <>
          <div className="absolute top-[14%] left-[4.8%] w-11 opacity-90 drop-shadow-[0_6px_10px_rgba(44,73,38,0.12)]">
            <AiChipMascot className="animate-charm-float-a block h-auto w-full" />
          </div>
          <div className="absolute top-[11%] left-[25.5%] w-8 opacity-85 drop-shadow-[0_6px_10px_rgba(44,73,38,0.11)]">
            <DesignerCursor className="animate-charm-float-c block h-auto w-full" />
          </div>
          <div className="absolute top-[18%] left-[40%] w-10 opacity-90 drop-shadow-[0_6px_10px_rgba(44,73,38,0.12)]">
            <BezierPenNib className="animate-charm-float-b block h-auto w-full" />
          </div>
          <div className="absolute top-[20%] right-[21%] w-8 opacity-90 drop-shadow-[0_6px_10px_rgba(44,73,38,0.11)]">
            <AiPromptSpark className="animate-charm-float-a block h-auto w-full" />
          </div>
          <div className="absolute bottom-[13.5%] left-[48.5%] w-10 opacity-88 drop-shadow-[0_6px_10px_rgba(44,73,38,0.12)]">
            <UiSwatchCard className="animate-charm-float-c block h-auto w-full" />
          </div>
          <div className="absolute right-[19%] bottom-[19%] w-11 opacity-90 drop-shadow-[0_6px_10px_rgba(44,73,38,0.12)]">
            <CodeTagChip className="animate-charm-float-b block h-auto w-full" />
          </div>
        </>
      )}

      {/* Top-right hanging ficus foliage (horizontally mirrored cleanly from edge) */}
      <div
        className={`absolute -top-4 -right-4 -scale-x-100 will-change-transform ${
          isStaticFallback
            ? "w-[clamp(140px,36vw,210px)] opacity-75 sm:w-[clamp(175px,24vw,300px)]"
            : "w-[clamp(175px,24vw,360px)] opacity-90"
        }`}
      >
        <img
          src="/assets/scene-01/leaves-top-left.webp"
          alt=""
          width={867}
          height={515}
          loading="lazy"
          className="animate-leaf-sway-top block h-auto w-full object-contain"
        />
      </div>

      {/* Bottom-right foreground bokeh foliage (desktop / wider screens) */}
      {!isStaticFallback ? (
        <div className="absolute -right-4 -bottom-4 hidden w-[clamp(195px,24vw,365px)] -scale-x-100 opacity-85 lg:block will-change-transform">
          <img
            src="/assets/scene-01/leaves-bottom-left.webp"
            alt=""
            width={947}
            height={659}
            loading="lazy"
            className="animate-leaf-sway-bottom block h-auto w-full object-contain"
          />
        </div>
      ) : null}
    </div>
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
        className="absolute inset-x-0 bottom-0 h-[18dvh] bg-[linear-gradient(180deg,rgba(243,235,211,0)_0%,rgba(218,204,166,0.34)_40%,rgba(205,189,146,0.52)_100%)]"
      />

      {/* Textured, sunlit sage-green circular backdrop */}
      <div
        ref={circleRef}
        data-scene-layer="sage-backdrop"
        className="absolute top-[59%] left-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 will-change-transform sm:top-[56%] sm:h-[390px] sm:w-[390px] lg:top-[44%] lg:left-[58.5%] lg:h-[min(58vh,540px)] lg:w-[min(58vh,540px)]"
      >
        <SageCircleSurface
          uid="hero"
          entranceAttr
          className="motion-safe:opacity-0"
        />
      </div>
    </div>
  );
}
