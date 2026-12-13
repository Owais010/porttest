"use client";

import React, { useEffect, useRef, useImperativeHandle, forwardRef } from "react";
import {
  BoundedFrameLoader,
  SCENE_NARRATIVE_SEQUENCE,
  formatSequenceFrameUrl,
  type SequenceSpec,
} from "./frameLoader";
import { S1_TO_S3_FLOOR_SHADOWS } from "./s1ToS2Contacts";

export interface SequenceCanvasHandle {
  renderProgress: (progress: number) => void;
}

interface SequenceCanvasProps {
  spec?: SequenceSpec;
  className?: string;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Draws physically grounded three-level studio floor shadows (directional cast,
 * soft ambient occlusion, and tight per-wheel / per-shoe contact shadows)
 * interpolated smoothly between adjacent keyframe footprints at 60 FPS.
 */
function drawGroundedShadows(
  ctx: CanvasRenderingContext2D,
  exactPos: number,
  dx: number,
  dy: number,
  drawW: number,
  drawH: number
): void {
  const maxIdx = S1_TO_S3_FLOOR_SHADOWS.length - 1;
  if (maxIdx < 0) return;

  const i0 = Math.max(0, Math.min(maxIdx, Math.floor(exactPos)));
  const i1 = Math.max(0, Math.min(maxIdx, Math.ceil(exactPos)));
  const frac = exactPos - i0;

  const s0 = S1_TO_S3_FLOOR_SHADOWS[i0];
  const s1 = S1_TO_S3_FLOOR_SHADOWS[i1];
  if (!s0 || !s1) return;

  const aoCx = lerp(s0.ao[0], s1.ao[0], frac);
  const aoCy = lerp(s0.ao[1], s1.ao[1], frac);
  const aoW = lerp(s0.ao[2], s1.ao[2], frac);

  const baseCx = dx + aoCx * drawW;
  const baseCy = dy + aoCy * drawH;
  const baseRx = Math.max(48, aoW * drawW * 0.56);
  const baseRy = Math.max(12, drawH * 0.028);

  // Level 3: Soft directional cast shadow extending down-right from upper-left key light
  ctx.save();
  ctx.translate(baseCx + drawW * 0.045, baseCy + drawH * 0.008);
  ctx.transform(1, 0, -0.34, 1, 0, 0);
  const castGrad = ctx.createRadialGradient(
    0,
    0,
    baseRx * 0.14,
    0,
    0,
    baseRx * 1.15
  );
  castGrad.addColorStop(0, "rgba(26, 28, 22, 0.11)");
  castGrad.addColorStop(0.55, "rgba(26, 28, 22, 0.04)");
  castGrad.addColorStop(1, "rgba(26, 28, 22, 0)");
  ctx.fillStyle = castGrad;
  ctx.beginPath();
  ctx.ellipse(0, 0, baseRx * 1.15, baseRy * 1.35, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Level 2: Ambient occlusion pooling under chair casters and grounded shoes
  ctx.save();
  const aoGrad = ctx.createRadialGradient(
    baseCx,
    baseCy,
    baseRx * 0.12,
    baseCx,
    baseCy,
    baseRx
  );
  aoGrad.addColorStop(0, "rgba(20, 22, 18, 0.15)");
  aoGrad.addColorStop(0.58, "rgba(20, 22, 18, 0.05)");
  aoGrad.addColorStop(1, "rgba(20, 22, 18, 0)");
  ctx.fillStyle = aoGrad;
  ctx.beginPath();
  ctx.ellipse(baseCx, baseCy, baseRx, baseRy, 0, 0, Math.PI * 2);
  ctx.fill();

  // Level 1: Tight contact shadows beneath the active frame's grounded shoes & casters
  const activePts = frac < 0.5 ? s0.pts : s1.pts;
  for (const [cx, cy, cw] of activePts) {
    const px = dx + cx * drawW;
    const py = dy + cy * drawH;
    const rx = Math.max(15, cw * drawW * 0.48);
    const ry = Math.max(4, drawH * 0.0085);
    const cGrad = ctx.createRadialGradient(px, py, rx * 0.1, px, py, rx);
    cGrad.addColorStop(0, "rgba(14, 16, 12, 0.52)");
    cGrad.addColorStop(0.55, "rgba(14, 16, 12, 0.2)");
    cGrad.addColorStop(1, "rgba(14, 16, 12, 0)");
    ctx.fillStyle = cGrad;
    ctx.beginPath();
    ctx.ellipse(px, py, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

/**
 * HiDPI scroll-scrubbed Canvas renderer backed by BoundedFrameLoader, handing off
 * seamlessly at Scene 02 rest to the articulated 60 FPS wrist-and-pen sprite.
 */
export const SequenceCanvas = forwardRef<
  SequenceCanvasHandle,
  SequenceCanvasProps
>(function SequenceCanvas(
  { spec = SCENE_NARRATIVE_SEQUENCE, className = "" },
  ref
) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const idleOverlayRef = useRef<HTMLDivElement>(null);
  const idleBodyRef = useRef<HTMLImageElement>(null);
  const idleHandRef = useRef<HTMLImageElement>(null);
  const isSettledRef = useRef<boolean>(false);
  const loaderRef = useRef<BoundedFrameLoader | null>(null);
  const hasRealFramesRef = useRef<boolean>(false);
  const lastProgressRef = useRef<number>(0);

  const drawFrame = (progress: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const clamped = Math.max(0, Math.min(1, progress));
    lastProgressRef.current = clamped;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const targetW = Math.round(rect.width * dpr);
    const targetH = Math.round(rect.height * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.clearRect(0, 0, rect.width, rect.height);

    const exactPos = clamped * (spec.totalFrames - 1);
    const frameIndex = Math.round(exactPos);
    const idleImagesReady = Boolean(
      idleBodyRef.current?.complete && idleHandRef.current?.complete
    );
    // Engage articulated Scene 02 pen-play overlay strictly when resting on frame-0004 (pos ~3)
    const shouldSettle =
      Math.abs(exactPos - 3) <= 0.14 &&
      hasRealFramesRef.current &&
      idleImagesReady;

    if (shouldSettle !== isSettledRef.current) {
      isSettledRef.current = shouldSettle;
      if (idleOverlayRef.current) {
        idleOverlayRef.current.style.opacity = shouldSettle ? "1" : "0";
      }
      if (idleHandRef.current) {
        idleHandRef.current.classList.toggle(
          "animate-hand-idle-s2",
          shouldSettle
        );
      }
    }

    if (hasRealFramesRef.current && loaderRef.current) {
      const bitmap = loaderRef.current.getFrame(frameIndex);
      if (bitmap) {
        const scale = Math.min(
          rect.width / bitmap.width,
          rect.height / bitmap.height
        );
        const drawW = bitmap.width * scale;
        const drawH = bitmap.height * scale;
        const dx = (rect.width - drawW) * 0.5;
        const dy = rect.height - drawH;
        drawGroundedShadows(ctx, exactPos, dx, dy, drawW, drawH);
        if (!shouldSettle) {
          ctx.drawImage(bitmap, dx, dy, drawW, drawH);
        }
      }
    }
  };

  useEffect(() => {
    if (!spec.ready) {
      hasRealFramesRef.current = false;
      drawFrame(lastProgressRef.current);
      return;
    }

    const loader = new BoundedFrameLoader({
      totalFrames: spec.totalFrames,
      getFrameUrl: (i) => formatSequenceFrameUrl(spec, i),
      windowRadius: spec.totalFrames,
      maxCached: Math.max(10, spec.totalFrames + 2),
      onFrameReady: () => {
        drawFrame(lastProgressRef.current);
      },
    });
    loaderRef.current = loader;

    void loader.probeAvailability().then((available) => {
      hasRealFramesRef.current = available;
      drawFrame(lastProgressRef.current);
    });

    const warmBody = new Image();
    warmBody.src = "/assets/scene-02/mascot-s2-body.webp";
    const warmHand = new Image();
    warmHand.src = "/assets/scene-02/mascot-s2-hand.webp";

    const onResize = () => drawFrame(lastProgressRef.current);
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      window.removeEventListener("resize", onResize);
      loader.dispose();
      loaderRef.current = null;
    };
  }, [spec]);

  useImperativeHandle(ref, () => ({
    renderProgress: drawFrame,
  }));

  return (
    <div className={`relative h-full w-full ${className}`}>
      <canvas
        ref={canvasRef}
        aria-label="Scroll-synchronized character transition canvas"
        className="block h-full w-full"
      />
      {/* Articulated Scene 02 settled wrist & pen idle (0% layout shift, 60 FPS GPU) */}
      <div
        ref={idleOverlayRef}
        style={{ opacity: 0 }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <img
          ref={idleBodyRef}
          src="/assets/scene-02/mascot-s2-body.webp"
          alt=""
          width={1320}
          height={1280}
          onLoad={() => drawFrame(lastProgressRef.current)}
          className="absolute inset-0 z-10 block h-full w-full select-none object-contain object-bottom"
        />
        <img
          ref={idleHandRef}
          src="/assets/scene-02/mascot-s2-hand.webp"
          alt=""
          width={180}
          height={186}
          onLoad={() => drawFrame(lastProgressRef.current)}
          style={{
            left: "40.000%",
            top: "44.531%",
            width: "13.636%",
            height: "14.531%",
          }}
          className="pointer-events-none absolute z-20 block select-none object-contain"
        />
      </div>
    </div>
  );
});
