import React from "react";

interface DeskEnvironmentProps {
  deskGroupRef?: React.RefObject<HTMLDivElement | null>;
}

const DESK_FEET = [
  { id: "front-left", left: "3.4%", top: "95.3%", width: "6.4%", height: "2.4%" },
  { id: "front-right", left: "91.4%", top: "95.3%", width: "6.4%", height: "2.4%" },
  { id: "back-left", left: "12.3%", top: "89.1%", width: "5.2%", height: "1.9%" },
  { id: "back-right", left: "82.6%", top: "89.1%", width: "5.2%", height: "1.9%" },
];

/**
 * Independent right-edge desk & workspace props with physically grounded
 * three-level floor shadows (contact, ambient occlusion, directional cast)
 * and tabletop contact shadows consistent with an upper-left studio light.
 */
export function DeskEnvironment({ deskGroupRef }: DeskEnvironmentProps) {
  return (
    <div
      ref={deskGroupRef}
      data-scene-layer="desk-environment"
      className="pointer-events-none absolute inset-0 z-20 hidden select-none lg:block"
    >
      <div
        data-desk-entrance
        className="pointer-events-none absolute inset-0 motion-safe:opacity-0 will-change-transform"
      >
      {/* Desk, laptop & books anchor (with attached floor shadows inside its frame) */}
      <div
        data-prop="desk"
        style={{
          bottom: "var(--desk-bottom)",
          right: "var(--desk-right)",
          width: "var(--desk-w)",
        }}
        className="absolute z-10 will-change-transform"
      >
        {/* Level 3: Soft directional cast shadow extending down-right (upper-left light) */}
        <div
          aria-hidden="true"
          style={{
            left: "8%",
            top: "89%",
            width: "96%",
            height: "15%",
            transform: "skewX(-22deg)",
          }}
          className="pointer-events-none absolute z-0 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(26,28,22,0.11)_0%,rgba(26,28,22,0.04)_52%,rgba(26,28,22,0)_78%)] blur-[7px]"
        />

        {/* Level 2: Subtle under-desk ambient occlusion pooling */}
        <div
          aria-hidden="true"
          style={{
            left: "5%",
            top: "87%",
            width: "91%",
            height: "12%",
          }}
          className="pointer-events-none absolute z-0 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(22,24,18,0.12)_0%,rgba(22,24,18,0)_74%)] blur-[5px]"
        />

        {/* Level 1: Tight contact shadows directly beneath all 4 desk feet */}
        {DESK_FEET.map((foot) => (
          <div
            key={foot.id}
            aria-hidden="true"
            style={{
              left: foot.left,
              top: foot.top,
              width: foot.width,
              height: foot.height,
            }}
            className="pointer-events-none absolute z-0 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(16,18,14,0.52)_0%,rgba(16,18,14,0.2)_55%,rgba(16,18,14,0)_85%)] blur-[1px]"
          />
        ))}

        <img
          src="/assets/props/desk-laptop-books.webp"
          alt="Minimalist desk with laptop and books"
          width={823}
          height={481}
          fetchPriority="high"
          className="relative z-10 h-auto w-full object-contain"
        />
      </div>

      {/* Articulated forest-green lamp: base grounded squarely atop the 3-book stack */}
      <div
        data-prop="lamp"
        style={{
          bottom:
            "calc(var(--desk-bottom) + var(--desk-h) * 0.795 - var(--lamp-h) * 0.037)",
          right: "calc(var(--desk-right) + var(--desk-w) * 0.095)",
          width: "var(--lamp-w)",
        }}
        className="absolute z-20 will-change-transform"
      >
        {/* Subtle warm light cone beneath the shade */}
        <div
          aria-hidden="true"
          className="absolute top-[36%] -left-[22%] h-[180px] w-[180px] rounded-full bg-[radial-gradient(circle,rgba(255,248,214,0.72)_0%,rgba(244,237,216,0)_72%)]"
        />
        {/* Tight contact shadow beneath lamp base on the top book (cast slightly right) */}
        <div
          aria-hidden="true"
          style={{
            bottom: "calc(var(--lamp-h) * 0.026)",
            left: "40%",
            width: "52%",
            height: "5%",
          }}
          className="pointer-events-none absolute z-0 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(16,18,14,0.42)_0%,rgba(16,18,14,0)_78%)] blur-[1.5px]"
        />
        <img
          src="/assets/props/desk-lamp.webp"
          alt="Articulated forest-green desk lamp resting on books"
          width={346}
          height={427}
          fetchPriority="high"
          className="relative z-10 h-auto w-full object-contain"
        />
      </div>

      {/* Trailing pothos plant: pot grounded on right tabletop beside the books */}
      <div
        data-prop="plant"
        style={{
          bottom:
            "calc(var(--desk-bottom) + var(--desk-h) * 0.598 - var(--plant-h) * 0.2)",
          right: "calc(var(--desk-right) + var(--desk-w) * -0.025)",
          width: "var(--plant-w)",
        }}
        className="absolute z-30 will-change-transform"
      >
        {/* Tight contact shadow beneath the ceramic pot base on the tabletop */}
        <div
          aria-hidden="true"
          style={{
            bottom: "calc(var(--plant-h) * 0.188)",
            left: "37%",
            width: "32%",
            height: "3.2%",
          }}
          className="pointer-events-none absolute z-0 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(16,18,14,0.38)_0%,rgba(16,18,14,0)_78%)] blur-[1.5px]"
        />
        <img
          src="/assets/props/desk-plant.webp"
          alt="Potted pothos plant with trailing vines"
          width={340}
          height={461}
          fetchPriority="high"
          className="relative z-10 h-auto w-full object-contain"
        />
      </div>

      {/* Black </> coffee mug grounded flush on the left flat notebook with contact shadow */}
      <div
        data-prop="mug"
        style={{
          bottom:
            "calc(var(--desk-bottom) + var(--desk-h) * 0.626 - var(--mug-h) * 0.078)",
          right: "calc(var(--desk-right) + var(--desk-w) * 0.755)",
          width: "var(--mug-w)",
        }}
        className="absolute z-20 will-change-transform"
      >
        {/* Tight contact shadow beneath mug base (cast slightly down-right) */}
        <div
          aria-hidden="true"
          style={{
            bottom: "calc(var(--mug-h) * 0.052)",
            left: "8%",
            width: "76%",
            height: "13%",
          }}
          className="pointer-events-none absolute z-0 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(14,16,12,0.46)_0%,rgba(14,16,12,0.16)_58%,rgba(14,16,12,0)_84%)] blur-[1px]"
        />

        {/* Animated coffee steam */}
        <svg
          aria-hidden="true"
          viewBox="0 0 60 54"
          fill="none"
          className="pointer-events-none absolute -top-[34px] left-[10%] h-9 w-10"
        >
          <path
            d="M19 50C14 40 24 31 19 20C15 12 21 6 23 2"
            stroke="#6a7066"
            strokeWidth="1.8"
            strokeLinecap="round"
            className="steam-wisp-1"
          />
          <path
            d="M31 51C36 41 26 32 32 21C35 14 29 8 30 3"
            stroke="#7f867a"
            strokeWidth="1.6"
            strokeLinecap="round"
            className="steam-wisp-2"
          />
          <path
            d="M42 49C39 42 46 34 42 25C40 19 43 13 45 9"
            stroke="#8e9489"
            strokeWidth="1.4"
            strokeLinecap="round"
            className="steam-wisp-3"
          />
        </svg>

        <img
          src="/assets/props/coffee-mug.webp"
          alt="Black coffee mug with code symbol"
          width={246}
          height={205}
          fetchPriority="high"
          className="relative z-10 h-auto w-full object-contain"
        />
      </div>
      </div>
    </div>
  );
}
