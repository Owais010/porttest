"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Scene01Hero } from "@/components/scenes/Scene01Hero";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Master stage wrapper preparing independent layer refs and GSAP ScrollTrigger
 * orchestration for future Scenes 02 and 03 without executing unbuilt scenes yet.
 */
export function ScrollStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const heroCopyRef = useRef<HTMLDivElement>(null);
  const mascotContainerRef = useRef<HTMLDivElement>(null);
  const deskGroupRef = useRef<HTMLDivElement>(null);
  const sageBackdropRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Register responsive ScrollTrigger context ready for Phase 03 transitions.
      mm.add(
        {
          isDesktop: "(min-width: 1024px)",
          isMobile: "(max-width: 1023px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        () => {
          ScrollTrigger.refresh();
        }
      );
    },
    { scope: stageRef }
  );

  return (
    <div ref={stageRef} className="relative w-full">
      <Scene01Hero
        heroCopyRef={heroCopyRef}
        mascotContainerRef={mascotContainerRef}
        deskGroupRef={deskGroupRef}
        sageBackdropRef={sageBackdropRef}
      />
    </div>
  );
}
