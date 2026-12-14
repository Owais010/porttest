"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { useGSAP } from "@gsap/react";
import { Scene01Hero } from "@/components/scenes/Scene01Hero";
import { Scene02About } from "@/components/scenes/Scene02About";
import { Scene03Work } from "@/components/scenes/Scene03Work";
import {
  SequenceCanvas,
  type SequenceCanvasHandle,
} from "@/components/motion/SequenceCanvas";

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin, useGSAP);

/**
 * Pixel-locked coordinates for matching frame-0001 (1320x1280) directly
 * over Scene01Hero's mascot-s1-complete.webp (1122x1402) with <1px handoff seam.
 */
const HERO_STEM_X = 563.5 / 1122;
const HERO_FLOOR_Y = 1395 / 1402;
const HERO_MASCOT_H = (1395 - 14) / 1402;

const SEQ_STEM_X = 610 / 1320;
const SEQ_FLOOR_Y = 1244 / 1280;
const SEQ_MASCOT_H = (1244 - 34) / 1280;
const SEQ_ASPECT = 1320 / 1280;

/**
 * Master ScrollStage coordinating the continuous Scene 01 -> Scene 02 scroll
 * choreography via one scrubbed GSAP timeline, while keeping the Scene 01
 * homepage completely untouched at scroll progress 0.
 */
export function ScrollStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const pinnedViewportRef = useRef<HTMLDivElement>(null);
  const heroCopyRef = useRef<HTMLDivElement>(null);
  const mascotContainerRef = useRef<HTMLDivElement>(null);
  const deskGroupRef = useRef<HTMLDivElement>(null);
  const sageBackdropRef = useRef<HTMLDivElement>(null);
  const botanicalRef = useRef<HTMLDivElement>(null);
  const sequenceWrapperRef = useRef<HTMLDivElement>(null);
  const sequenceCanvasRef = useRef<SequenceCanvasHandle>(null);
  const aboutCopyRef = useRef<HTMLDivElement>(null);
  const aboutAtmosphereRef = useRef<HTMLDivElement>(null);
  const workHeaderRef = useRef<HTMLDivElement>(null);
  const workFoldersRef = useRef<HTMLDivElement>(null);
  const workAtmosphereRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 1024px)",
          noReduce: "(prefers-reduced-motion: no-preference)",
        },
        (context) => {
          const { isDesktop, noReduce } = context.conditions ?? {};
          if (!isDesktop || !noReduce) return;

          const computeMetrics = () => {
            const heroEl = mascotContainerRef.current;
            const stageEl = pinnedViewportRef.current;
            const seqEl = sequenceWrapperRef.current;
            if (!heroEl || !stageEl || !seqEl) {
              return { deltaX2: -560, deltaY2: 10, deltaX3: -120, deltaY3: 14 };
            }

            const heroRect = heroEl.getBoundingClientRect();
            const stageRect = stageEl.getBoundingClientRect();

            const seqH = heroRect.height * (HERO_MASCOT_H / SEQ_MASCOT_H);
            const seqW = seqH * SEQ_ASPECT;
            const seqLeft0 =
              heroRect.left -
              stageRect.left +
              heroRect.width * HERO_STEM_X -
              seqW * SEQ_STEM_X;
            const seqTop0 =
              heroRect.top -
              stageRect.top +
              heroRect.height * HERO_FLOOR_Y -
              seqH * SEQ_FLOOR_Y;

            seqEl.style.left = `${seqLeft0}px`;
            seqEl.style.top = `${seqTop0}px`;
            seqEl.style.width = `${seqW}px`;
            seqEl.style.height = `${seqH}px`;

            const currentStemX = seqLeft0 + seqW * SEQ_STEM_X;

            // Scene 02 destination: left side in front of sage circle, clearing right-column copy
            const targetStemX2 = Math.max(seqW * 0.31, stageRect.width * 0.212);
            const deltaX2 = targetStemX2 - currentStemX;
            const deltaY2 = Math.round(stageRect.height * 0.014);

            // Scene 03 destination: dead horizontal center for Selected Projects
            const targetStemX3 = stageRect.width * 0.5;
            const deltaX3 = targetStemX3 - currentStemX;
            const deltaY3 = Math.round(stageRect.height * 0.002);

            return { deltaX2, deltaY2, deltaX3, deltaY3 };
          };

          let metrics = computeMetrics();

          // Initial Scene 02 & Scene 03 hidden states without disturbing Scene 01 at rest
          gsap.set(sequenceWrapperRef.current, { autoAlpha: 0, x: 0, y: 0, scale: 1 });
          gsap.set(mascotContainerRef.current, { autoAlpha: 1 });
          gsap.set(aboutCopyRef.current, { autoAlpha: 0, y: 28 });
          gsap.set(aboutAtmosphereRef.current, { autoAlpha: 0, x: 24 });
          gsap.set(workHeaderRef.current, { autoAlpha: 0, y: -18 });
          gsap.set(workFoldersRef.current, { autoAlpha: 0 });
          gsap.set(workAtmosphereRef.current, { autoAlpha: 0 });
          const projectFolders = gsap.utils.toArray<HTMLElement>(
            "#work [data-project-folder]"
          );
          gsap.set(projectFolders, {
            autoAlpha: 0,
            scale: 0.36,
            y: 16,
            x: (i: number) => (1.5 - i) * 38,
          });
          const workFlanks = gsap.utils.toArray<HTMLElement>(
            "#work [data-work-flank]"
          );
          gsap.set(workFlanks, {
            autoAlpha: 0,
            x: (i: number) => (i === 0 ? -24 : 24),
          });

          const frameState = { progress: 0 };
          let handoffActive = false;
          let wordTrainPlayed = false;

          // Word-by-word popper train for Scene 02 paragraph (enlarges & glides right like train cars)
          const aboutWords = gsap.utils.toArray<HTMLElement>(
            "#about [data-about-word]"
          );
          gsap.set(aboutWords, {
            autoAlpha: 0,
            scale: 0.32,
            x: -14,
            y: 7,
          });
          const wordTrain = gsap
            .timeline({ paused: true })
            .to(aboutWords, {
              autoAlpha: 1,
              scale: 1,
              x: 0,
              y: 0,
              duration: 0.42,
              stagger: { each: 0.048, from: "start" },
              ease: "back.out(2.35)",
            });

          const master = gsap.timeline({
            onUpdate: function (this: gsap.core.Timeline) {
              const shouldShowSequence = this.progress() >= 0.004;
              if (shouldShowSequence === handoffActive) return;
              handoffActive = shouldShowSequence;
              if (sequenceWrapperRef.current) {
                sequenceWrapperRef.current.style.opacity = shouldShowSequence ? "1" : "0";
                sequenceWrapperRef.current.style.visibility = shouldShowSequence
                  ? "visible"
                  : "hidden";
              }
              if (mascotContainerRef.current) {
                mascotContainerRef.current.style.opacity = shouldShowSequence ? "0" : "1";
                mascotContainerRef.current.style.visibility = shouldShowSequence
                  ? "hidden"
                  : "visible";
              }
            },
            scrollTrigger: {
              id: "scene-narrative",
              trigger: pinnedViewportRef.current,
              start: "top top",
              end: "+=155%",
              pin: true,
              scrub: 0.3,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onRefresh: () => {
                metrics = computeMetrics();
                sequenceCanvasRef.current?.renderProgress(frameState.progress);
              },
              onUpdate: (self) => {
                const section =
                  self.progress >= 0.72
                    ? "work"
                    : self.progress >= 0.3
                      ? "about"
                      : "home";
                window.dispatchEvent(
                  new CustomEvent("portfolio:section-change", {
                    detail: { section, progress: self.progress },
                  })
                );
                if (
                  self.progress >= 0.42 &&
                  self.progress <= 0.68 &&
                  !wordTrainPlayed
                ) {
                  wordTrainPlayed = true;
                  wordTrain.restart();
                } else if (self.progress < 0.24 && wordTrainPlayed) {
                  wordTrainPlayed = false;
                  wordTrain.pause(0);
                }
              },
            },
          });

          // --- PHASE 1: SCENE 01 -> SCENE 02 (0.00 -> 0.48) ---
          master
            .to(
              heroCopyRef.current,
              {
                y: -40,
                autoAlpha: 0,
                duration: 0.13,
                ease: "power2.inOut",
              },
              0.02
            )
            .to(
              botanicalRef.current,
              {
                autoAlpha: 0,
                duration: 0.14,
                ease: "power2.inOut",
              },
              0.02
            )
            .to(
              deskGroupRef.current,
              {
                xPercent: 112,
                autoAlpha: 0,
                duration: 0.22,
                ease: "power2.inOut",
              },
              0.04
            )
            .to(
              sageBackdropRef.current,
              {
                left: "22.2%",
                top: "49%",
                scale: 1.03,
                duration: 0.32,
                ease: "power2.inOut",
              },
              0.08
            )
            .to(
              sequenceWrapperRef.current,
              {
                x: () => metrics.deltaX2,
                y: () => metrics.deltaY2,
                scale: 1.07,
                duration: 0.32,
                ease: "power2.inOut",
              },
              0.08
            )
            .to(
              frameState,
              {
                progress: 0.5,
                duration: 0.4,
                ease: "none",
                onUpdate: () => {
                  sequenceCanvasRef.current?.renderProgress(
                    frameState.progress
                  );
                },
              },
              0.02
            )
            .to(
              aboutAtmosphereRef.current,
              {
                x: 0,
                autoAlpha: 1,
                duration: 0.14,
                ease: "power2.out",
              },
              0.32
            )
            .to(
              aboutCopyRef.current,
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.14,
                ease: "power3.out",
              },
              0.34
            )
            .fromTo(
              "#about [data-draw-underline]",
              { drawSVG: "0% 0%" },
              {
                drawSVG: "0% 100%",
                duration: 0.12,
                stagger: 0.02,
                ease: "power2.out",
              },
              0.37
            )

            // --- PHASE 2: SCENE 02 -> SCENE 03 WORK (0.56 -> 1.00) ---
            .to(
              aboutAtmosphereRef.current,
              {
                x: 24,
                autoAlpha: 0,
                duration: 0.12,
                ease: "power2.in",
              },
              0.56
            )
            .to(
              aboutCopyRef.current,
              {
                y: -28,
                autoAlpha: 0,
                duration: 0.12,
                ease: "power2.in",
              },
              0.56
            )
            .to(
              sageBackdropRef.current,
              {
                left: "50%",
                top: "58%",
                scale: 0.96,
                duration: 0.32,
                ease: "power2.inOut",
              },
              0.58
            )
            .to(
              sequenceWrapperRef.current,
              {
                x: () => metrics.deltaX3,
                y: () => metrics.deltaY3,
                scale: 0.94,
                duration: 0.32,
                ease: "power2.inOut",
              },
              0.58
            )
            .to(
              frameState,
              {
                progress: 1,
                duration: 0.34,
                ease: "none",
                onUpdate: () => {
                  sequenceCanvasRef.current?.renderProgress(
                    frameState.progress
                  );
                },
              },
              0.58
            )
            .to(
              workAtmosphereRef.current,
              {
                autoAlpha: 1,
                duration: 0.16,
                ease: "power2.out",
              },
              0.72
            )
            .to(
              workHeaderRef.current,
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.16,
                ease: "power3.out",
              },
              0.74
            )
            .fromTo(
              "#work [data-draw-underline]",
              { drawSVG: "0% 0%" },
              {
                drawSVG: "0% 100%",
                duration: 0.12,
                stagger: 0.02,
                ease: "power2.out",
              },
              0.78
            )
            .set(workFoldersRef.current, { autoAlpha: 1 }, 0.78)
            .to(
              projectFolders,
              {
                x: 0,
                y: 0,
                scale: 1,
                autoAlpha: 1,
                duration: 0.16,
                stagger: { each: 0.02, from: "center" },
                ease: "back.out(1.75)",
              },
              0.8
            )
            .to(
              workFlanks,
              {
                x: 0,
                autoAlpha: 1,
                duration: 0.16,
                stagger: 0.03,
                ease: "power2.out",
              },
              0.8
            );
        }
      );

      // Mobile word-by-word popper train for static About Me section
      mm.add(
        {
          isMobile: "(max-width: 1023px)",
          noReduce: "(prefers-reduced-motion: no-preference)",
        },
        (context) => {
          const { isMobile, noReduce } = context.conditions ?? {};
          if (!isMobile || !noReduce) return;

          const mobileWords = gsap.utils.toArray<HTMLElement>(
            "#about-static [data-about-word]"
          );
          if (mobileWords.length === 0) return;

          gsap.set(mobileWords, {
            autoAlpha: 0,
            scale: 0.32,
            x: -12,
            y: 6,
          });

          gsap.to(mobileWords, {
            autoAlpha: 1,
            scale: 1,
            x: 0,
            y: 0,
            duration: 0.4,
            stagger: { each: 0.045, from: "start" },
            ease: "back.out(2.3)",
            scrollTrigger: {
              trigger: "#about-static [data-about-body]",
              start: "top 86%",
              toggleActions: "play none none reset",
            },
          });
        }
      );
    },
    { scope: stageRef }
  );

  return (
    <div ref={stageRef} className="relative w-full">
      {/* Pinned desktop narrative stage */}
      <div
        ref={pinnedViewportRef}
        className="relative w-full motion-safe:lg:h-dvh motion-safe:lg:overflow-hidden"
      >
        <Scene01Hero
          heroCopyRef={heroCopyRef}
          mascotContainerRef={mascotContainerRef}
          deskGroupRef={deskGroupRef}
          sageBackdropRef={sageBackdropRef}
          botanicalRef={botanicalRef}
        />

        {/* Scroll-scrubbed transition canvas (aligned pixel-exact to Scene01 mascot at scroll=0) */}
        <div
          ref={sequenceWrapperRef}
          data-scene-layer="sequence-canvas"
          className="pointer-events-none invisible absolute z-20 hidden motion-safe:lg:block will-change-transform origin-bottom"
        >
          <SequenceCanvas ref={sequenceCanvasRef} />
        </div>

        {/* Desktop Scene 02 & Scene 03 overlays (revealed naturally via ScrollTrigger) */}
        <div className="hidden motion-safe:lg:block">
          <Scene02About
            aboutCopyRef={aboutCopyRef}
            aboutAtmosphereRef={aboutAtmosphereRef}
          />
          <Scene03Work
            workHeaderRef={workHeaderRef}
            workFoldersRef={workFoldersRef}
            workAtmosphereRef={workAtmosphereRef}
          />
        </div>
      </div>

      {/* Mobile & reduced-motion accessible Scene 02 + Scene 03 fallbacks */}
      <div className="block lg:hidden motion-reduce:lg:block">
        <Scene02About isStaticFallback />
        <Scene03Work isStaticFallback />
      </div>
    </div>
  );
}
