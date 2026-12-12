"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { useGSAP } from "@gsap/react";
import { BrushUnderline, Scene01Backdrop } from "./EditorialVectors";
import { DeskEnvironment } from "./DeskEnvironment";

gsap.registerPlugin(DrawSVGPlugin, useGSAP);

interface Scene01HeroProps {
  heroCopyRef?: React.RefObject<HTMLDivElement | null>;
  mascotContainerRef?: React.RefObject<HTMLDivElement | null>;
  deskGroupRef?: React.RefObject<HTMLDivElement | null>;
  sageBackdropRef?: React.RefObject<HTMLDivElement | null>;
}

/**
 * Exact floor contact points inside the 1122x1402 mascot coordinate space:
 * grounded green sneaker + all 4 visible chair casters.
 */
const GROUND_CONTACTS = [
  {
    id: "shoe",
    left: "11.4%",
    top: "98.4%",
    width: "12.0%",
    height: "2.3%",
    rotate: "-2.5deg",
  },
  {
    id: "caster-back-left",
    left: "32.9%",
    top: "93.9%",
    width: "5.5%",
    height: "1.7%",
    rotate: "0deg",
  },
  {
    id: "caster-front-mid",
    left: "45.0%",
    top: "97.9%",
    width: "6.0%",
    height: "2.0%",
    rotate: "0deg",
  },
  {
    id: "caster-back-mid",
    left: "59.0%",
    top: "93.1%",
    width: "5.6%",
    height: "1.7%",
    rotate: "0deg",
  },
  {
    id: "caster-front-right",
    left: "74.2%",
    top: "95.3%",
    width: "6.0%",
    height: "1.9%",
    rotate: "0deg",
  },
];

export function Scene01Hero({
  heroCopyRef,
  mascotContainerRef,
  deskGroupRef,
  sageBackdropRef,
}: Scene01HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const internalSageRef = useRef<HTMLDivElement>(null);
  const internalDeskRef = useRef<HTMLDivElement>(null);

  const activeSageRef = sageBackdropRef ?? internalSageRef;
  const activeDeskRef = deskGroupRef ?? internalDeskRef;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          noReduce: "(prefers-reduced-motion: no-preference)",
          finePointer: "(pointer: fine)",
        },
        (context) => {
          const { noReduce, finePointer } = context.conditions ?? {};
          if (!noReduce) return;

          const tl = gsap.timeline({
            defaults: { ease: "power3.out" },
          });

          tl.from("[data-hero-title]", {
            y: 22,
            autoAlpha: 0,
            duration: 0.65,
          })
            .from(
              "[data-draw-underline]",
              {
                drawSVG: "0% 0%",
                duration: 0.65,
                stagger: 0.1,
                ease: "power2.out",
              },
              "-=0.35"
            )
            .from(
              "[data-scene-layer='sage-backdrop']",
              {
                scale: 0.94,
                autoAlpha: 0,
                duration: 0.75,
                ease: "power2.out",
              },
              0.05
            )
            .from(
              "[data-scene-layer='mascot']",
              {
                autoAlpha: 0,
                duration: 0.7,
              },
              0.12
            )
            .from(
              "[data-prop]",
              {
                x: 12,
                autoAlpha: 0,
                duration: 0.65,
                stagger: 0.06,
              },
              0.18
            );

          // Restrained mouse depth ONLY on the floating wall backdrop circle so
          // grounded chair, shoe, and desk stay locked cleanly to the floor plane.
          if (!finePointer || !sectionRef.current || !activeSageRef.current) {
            return;
          }

          const circleX = gsap.quickTo(activeSageRef.current, "x", {
            duration: 0.85,
            ease: "power3.out",
          });
          const circleY = gsap.quickTo(activeSageRef.current, "y", {
            duration: 0.85,
            ease: "power3.out",
          });

          const sectionEl = sectionRef.current;

          const handlePointerMove = (e: PointerEvent) => {
            const nx = (e.clientX / window.innerWidth - 0.5) * 2;
            const ny = (e.clientY / window.innerHeight - 0.5) * 2;
            circleX(-nx * 12);
            circleY(-ny * 6);
          };

          const handlePointerLeave = () => {
            circleX(0);
            circleY(0);
          };

          sectionEl.addEventListener("pointermove", handlePointerMove, {
            passive: true,
          });
          sectionEl.addEventListener("pointerleave", handlePointerLeave, {
            passive: true,
          });

          return () => {
            sectionEl.removeEventListener("pointermove", handlePointerMove);
            sectionEl.removeEventListener("pointerleave", handlePointerLeave);
          };
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-label="Homepage hero"
      className="relative flex min-h-dvh w-full items-center overflow-hidden bg-[#faf8f2] pt-20 pb-4 lg:h-dvh lg:max-h-dvh lg:pt-0 lg:pb-0"
    >
      {/* Subtle studio floor gradient + soft sage circular backdrop */}
      <Scene01Backdrop circleRef={activeSageRef} />

      {/* Main Layout Container */}
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1460px] flex-col justify-between px-6 sm:px-10 lg:flex-row lg:items-center lg:px-14 xl:px-20">
        {/* Left Side: Editorial Hierarchy — smaller "I'm" + dominant "Owais." */}
        <div
          ref={heroCopyRef}
          data-scene-layer="hero-copy"
          className="relative z-30 mt-3 text-left lg:mt-0 lg:w-[40%] lg:pb-4 will-change-transform"
        >
          <h1
            data-hero-title
            translate="no"
            className="flex flex-col items-start italic text-[#141414]"
          >
            <span className="text-[clamp(1.6rem,5.4vw,2.4rem)] leading-none font-semibold tracking-[-0.02em] text-[#262824] sm:text-[clamp(1.85rem,2.7vw,2.65rem)]">
              I&rsquo;m
            </span>
            <span className="relative mt-1.5 inline-block text-[clamp(4.6rem,18vw,6.8rem)] leading-[0.86] font-extrabold tracking-[-0.045em] sm:text-[clamp(5.6rem,10.5vw,10.2rem)]">
              Owais.
              <BrushUnderline className="pointer-events-none absolute -bottom-4 left-[1%] h-6 w-[98%] sm:-bottom-5 sm:h-8 lg:-bottom-6 lg:h-9" />
            </span>
          </h1>
        </div>

        {/* Right Side: Grounded Mascot + Chair Positioning Container */}
        <div className="relative mt-auto flex w-full flex-1 items-end justify-center lg:mt-0 lg:h-full lg:w-[60%]">
          <div
            ref={mascotContainerRef}
            data-scene-layer="mascot"
            className="relative z-20 mt-4 w-[min(84vw,370px)] sm:w-[min(60vw,430px)] lg:absolute lg:bottom-[2vh] lg:left-[3%] lg:mt-0 lg:h-[85vh] lg:max-h-[840px] lg:w-auto lg:aspect-[1122/1402] will-change-transform"
          >
            {/* Level 3: Broad soft directional cast shadow (upper-left light -> lower-right) */}
            <div
              aria-hidden="true"
              style={{
                left: "16%",
                top: "91.5%",
                width: "76%",
                height: "10%",
                transform: "skewX(-24deg)",
              }}
              className="pointer-events-none absolute z-0 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(26,28,22,0.12)_0%,rgba(26,28,22,0.04)_52%,rgba(26,28,22,0)_78%)] blur-[9px]"
            />

            {/* Level 2: Soft ambient occlusion pooling under the 5-star chair base & shoe */}
            <div
              aria-hidden="true"
              style={{
                left: "10%",
                top: "90%",
                width: "74%",
                height: "10.5%",
              }}
              className="pointer-events-none absolute z-0 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(20,22,18,0.15)_0%,rgba(20,22,18,0.05)_55%,rgba(20,22,18,0)_80%)] blur-[6px]"
            />

            {/* Level 1: Tight contact shadows directly beneath the shoe & every visible wheel */}
            {GROUND_CONTACTS.map((c) => (
              <div
                key={c.id}
                aria-hidden="true"
                style={{
                  left: c.left,
                  top: c.top,
                  width: c.width,
                  height: c.height,
                  transform: `rotate(${c.rotate})`,
                }}
                className="pointer-events-none absolute z-0 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(14,16,12,0.56)_0%,rgba(14,16,12,0.24)_56%,rgba(14,16,12,0)_85%)] blur-[1px]"
              />
            ))}

            {/* Approved mascot & chair body (solidly grounded, zero fake 2D rotation) */}
            <img
              src="/assets/scene-01/mascot-s1-body.webp"
              alt="Manga-styled illustration of Owais seated casually in an office swivel chair holding a pen"
              width={1122}
              height={1402}
              fetchPriority="high"
              className="relative z-10 block h-full w-full select-none object-contain"
            />

            {/* Independent GPU-smooth right hand + pen sprite pivoting ±7° at wrist bracelet */}
            <img
              src="/assets/scene-01/mascot-s1-hand.webp"
              alt=""
              aria-hidden="true"
              width={246}
              height={233}
              fetchPriority="high"
              style={{
                left: "21.569%",
                top: "11.555%",
                width: "21.925%",
                height: "16.619%",
              }}
              className="animate-hand-idle pointer-events-none absolute z-20 select-none object-contain"
            />
          </div>
        </div>
      </div>

      {/* Independent Desk, Lamp, Plant & Mug Environment */}
      <DeskEnvironment deskGroupRef={activeDeskRef} />
    </section>
  );
}
