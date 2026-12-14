"use client";

import React, { useEffect, useRef, useState } from "react";

interface PixelRoleMorphProps {
  firstRole?: string;
  secondRole?: string;
  className?: string;
}

/**
 * Renders the hero subtitle starting as "Software Developer", then performs a
 * crisp pixelated block-mosaic transition (via nearest-neighbor offscreen canvas
 * downsampling + subtle green/ink pixel scatter) into "Developer and Designer".
 * Sleeps at 0% CPU between transitions and respects prefers-reduced-motion.
 */
export function PixelRoleMorph({
  firstRole = "Software Developer",
  secondRole = "Developer and Designer",
  className = "",
}: PixelRoleMorphProps) {
  const [displayedRole, setDisplayedRole] = useState<string>(firstRole);
  const [isMorphing, setIsMorphing] = useState<boolean>(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textMeasureRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      setDisplayedRole(secondRole);
      return;
    }

    let cancelled = false;
    let rafId = 0;
    let timerId = 0;
    let current = firstRole;

    const runPixelMorph = (fromText: string, toText: string, onDone: () => void) => {
      const wrap = wrapRef.current;
      const canvas = canvasRef.current;
      const sampleEl = textMeasureRef.current;
      if (!wrap || !canvas || !sampleEl) {
        setDisplayedRole(toText);
        onDone();
        return;
      }

      const rect = wrap.getBoundingClientRect();
      const cssW = Math.max(220, Math.ceil(rect.width));
      const cssH = Math.max(32, Math.ceil(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);

      const cs = getComputedStyle(sampleEl);
      const fontStr = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;

      const renderTextBuffer = (label: string) => {
        const buf = document.createElement("canvas");
        buf.width = Math.round(cssW * dpr);
        buf.height = Math.round(cssH * dpr);
        const bctx = buf.getContext("2d");
        if (!bctx) return buf;
        bctx.scale(dpr, dpr);
        bctx.font = fontStr;
        bctx.textBaseline = "middle";
        bctx.textAlign = "left";
        bctx.fillStyle = "#262824";
        bctx.fillText(label, 0, cssH * 0.5);
        return buf;
      };

      const fromBuf = renderTextBuffer(fromText);
      const toBuf = renderTextBuffer(toText);
      const tiny = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        setDisplayedRole(toText);
        onDone();
        return;
      }

      setIsMorphing(true);
      const durationMs = 640;
      const startTs = performance.now();

      const tick = (now: number) => {
        if (cancelled) return;
        const p = Math.min(1, (now - startTs) / durationMs);

        // Crisp readable pixel mosaic: 1.5px -> 5.5px max square blocks at peak -> 1.5px
        const intensity = Math.sin(p * Math.PI);
        const blockPx = Math.max(1.5, Math.round((1.5 + intensity * 4.2) * 2) / 2);
        const tinyW = Math.max(24, Math.round(cssW / blockPx));
        const tinyH = Math.max(6, Math.round(cssH / blockPx));

        tiny.width = tinyW;
        tiny.height = tinyH;
        const tctx = tiny.getContext("2d");
        if (tctx) {
          tctx.clearRect(0, 0, tinyW, tinyH);
          tctx.imageSmoothingEnabled = true;

          // Smooth swap across midpoint mosaic peak
          const fromAlpha = p < 0.54 ? Math.max(0, 1 - p / 0.54) : 0;
          const toAlpha = p > 0.42 ? Math.min(1, (p - 0.42) / 0.58) : 0;

          if (fromAlpha > 0.01) {
            tctx.globalAlpha = fromAlpha;
            tctx.drawImage(fromBuf, 0, 0, tinyW, tinyH);
          }
          if (toAlpha > 0.01) {
            tctx.globalAlpha = toAlpha;
            tctx.drawImage(toBuf, 0, 0, tinyW, tinyH);
          }
          tctx.globalAlpha = 1;

          // Subtle brush-green pixel accent flickers near peak pixelation
          if (intensity > 0.45) {
            tctx.fillStyle = "rgba(69, 152, 58, 0.58)";
            const sparkCount = Math.round(intensity * 10);
            for (let i = 0; i < sparkCount; i++) {
              const sx = Math.floor(
                ((Math.sin((p * 47 + i * 19) * 12.9898) * 43758.5453) % 1 + 1) %
                  1 *
                  (tinyW * 0.78)
              );
              const sy = Math.floor(
                ((Math.cos((p * 31 + i * 7) * 78.233) * 19341.123) % 1 + 1) %
                  1 *
                  tinyH
              );
              tctx.fillRect(sx, sy, 1, 1);
            }
          }
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(tiny, 0, 0, canvas.width, canvas.height);

        if (p < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          setDisplayedRole(toText);
          setIsMorphing(false);
          onDone();
        }
      };

      rafId = requestAnimationFrame(tick);
    };

    // Initial morph cleanly after Owais. handwriting & underline settle (~1.95s)
    const scheduleNext = (delayMs: number) => {
      timerId = window.setTimeout(() => {
        if (cancelled) return;
        const nextText = current === firstRole ? secondRole : firstRole;
        runPixelMorph(current, nextText, () => {
          current = nextText;
          scheduleNext(current === secondRole ? 5400 : 2800);
        });
      }, delayMs);
    };

    scheduleNext(1950);

    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
      cancelAnimationFrame(rafId);
    };
  }, [firstRole, secondRole]);

  return (
    <div
      ref={wrapRef}
      data-hero-role
      className={`relative mt-7 inline-flex h-[1.5em] min-w-[min(88vw,430px)] items-center motion-safe:opacity-0 sm:mt-8 lg:mt-9 ${className}`}
    >
      <span className="sr-only">
        {firstRole} — {secondRole}
      </span>

      <span
        ref={textMeasureRef}
        aria-hidden="true"
        className={`block whitespace-nowrap text-[clamp(1.2rem,3.8vw,1.65rem)] leading-none font-semibold tracking-[-0.018em] text-[#262824] transition-opacity duration-75 sm:text-[clamp(1.3rem,2.1vw,1.78rem)] ${
          isMorphing ? "opacity-0" : "opacity-100"
        }`}
      >
        {displayedRole}
      </span>

      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{ imageRendering: "pixelated" }}
        className={`pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-75 ${
          isMorphing ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
