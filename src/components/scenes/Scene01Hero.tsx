"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { useGSAP } from "@gsap/react";
import {
  BotanicalCornerAccents,
  BrushUnderline,
  Scene01Backdrop,
} from "./EditorialVectors";
import { DeskEnvironment } from "./DeskEnvironment";
import { PixelRoleMorph } from "./PixelRoleMorph";

gsap.registerPlugin(DrawSVGPlugin, useGSAP);

interface Scene01HeroProps {
  heroCopyRef?: React.RefObject<HTMLDivElement | null>;
  mascotContainerRef?: React.RefObject<HTMLDivElement | null>;
  deskGroupRef?: React.RefObject<HTMLDivElement | null>;
  sageBackdropRef?: React.RefObject<HTMLDivElement | null>;
  botanicalRef?: React.RefObject<HTMLDivElement | null>;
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
  botanicalRef,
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

          // Select desk wrapper inside sectionRef
          const deskEntrance = sectionRef.current?.querySelector(
            "[data-desk-entrance]"
          );
          const strokePaths = gsap.utils.toArray<SVGPathElement>(
            "[data-write-stroke]"
          );

          gsap.set("[data-hero-word]", { autoAlpha: 1 });
          gsap.set(strokePaths, {
            autoAlpha: 0,
            attr: { "stroke-dashoffset": 108 },
          });
          gsap.set("[data-hero-im]", { y: 10, autoAlpha: 0 });
          gsap.set("[data-hero-role]", { y: 8, autoAlpha: 0 });
          gsap.set("[data-hero-underline]", { autoAlpha: 1 });
          gsap.set("[data-draw-underline]", { drawSVG: "0% 0%" });
          gsap.set("[data-sage-entrance]", {
            scale: 0.86,
            x: "22vw",
            autoAlpha: 0,
          });
          gsap.set("[data-mascot-entrance]", { x: "46vw", autoAlpha: 0 });
          gsap.set("[data-botanical-entrance='top']", {
            y: -26,
            x: -14,
            autoAlpha: 0,
          });
          gsap.set("[data-botanical-entrance='bottom']", {
            y: 24,
            x: -16,
            autoAlpha: 0,
          });
          if (deskEntrance) {
            gsap.set(deskEntrance, { x: "40vw", autoAlpha: 0 });
          }

          const heroWordText = sectionRef.current?.querySelector(
            "[data-hero-word] text"
          );

          const tl = gsap.timeline({
            defaults: { ease: "power3.out" },
            onComplete: () => {
              heroWordText?.removeAttribute("mask");
            },
          });

          // All entrance elements start cleanly together from blank ivory canvas:
          // 1. Isotropic 1:1 SVG handwriting stroke scrub tracing O -> w -> a -> i -> s -> .
          strokePaths.forEach((pathEl, i) => {
            const startAt = 0.06 + i * 0.14;
            tl.set(pathEl, { autoAlpha: 1 }, startAt).to(
              pathEl,
              {
                attr: { "stroke-dashoffset": 0 },
                duration: 0.3,
                ease: "power1.inOut",
              },
              startAt
            );
          });

          // 2. "I'm" fades smoothly alongside writing
          tl.to(
            "[data-hero-im]",
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.55,
              ease: "power2.out",
            },
            0.08
          )
            // 3. Bottom green brush underline draws simultaneously
            .to(
              "[data-draw-underline]",
              {
                drawSVG: "0% 100%",
                duration: 1.05,
                stagger: 0.1,
                ease: "power2.out",
              },
              0.1
            )
            // 4. Desk & props slide smoothly in from the right simultaneously
            .to(
              deskEntrance ?? "[data-prop]",
              {
                x: 0,
                autoAlpha: 1,
                duration: 1.1,
                ease: "power3.out",
              },
              0.08
            )
            // 5. Sage circle and chair + mascot roll simultaneously from right to left across screen
            .to(
              "[data-sage-entrance]",
              {
                x: 0,
                scale: 1,
                autoAlpha: 1,
                duration: 1.15,
                ease: "power3.out",
              },
              0.08
            )
            .to(
              "[data-mascot-entrance]",
              {
                x: 0,
                autoAlpha: 1,
                duration: 1.2,
                ease: "power3.out",
              },
              0.08
            )
            // 6. Hanging top leaves and bottom-left botanical cluster enter seamlessly together
            .to(
              "[data-botanical-entrance]",
              {
                x: 0,
                y: 0,
                autoAlpha: 1,
                duration: 1.05,
                ease: "power3.out",
              },
              0.12
            )
            // 7. Subtitle role appears beneath the green underline ready for pixel morph
            .to(
              "[data-hero-role]",
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.55,
                ease: "power2.out",
              },
              0.72
            );

          if (window.scrollY > 12) {
            tl.progress(1);
          }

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
      className="relative flex min-h-dvh w-full items-center overflow-hidden bg-transparent pt-20 pb-4 lg:h-dvh lg:max-h-dvh lg:pt-0 lg:pb-0"
    >
      {/* Subtle studio floor gradient + soft sage circular backdrop */}
      <Scene01Backdrop circleRef={activeSageRef} />

      {/* Hanging manga botanical vines above "a" and sprouting cluster below "O" */}
      <BotanicalCornerAccents leavesRef={botanicalRef} />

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
            <span
              data-hero-im
              className="motion-safe:opacity-0 text-[clamp(1.6rem,5.4vw,2.4rem)] leading-none font-semibold tracking-[-0.02em] text-[#262824] sm:text-[clamp(1.85rem,2.7vw,2.65rem)]"
            >
              I&rsquo;m
            </span>
            <span className="relative mt-1.5 inline-block text-[clamp(4.6rem,18vw,6.8rem)] leading-[0.86] font-extrabold tracking-[-0.045em] sm:text-[clamp(5.6rem,10.5vw,10.2rem)]">
              <span className="sr-only">Owais.</span>
              {/* 1:1 isotropic SVG typography + stroke mask so every pen stroke is perfectly circular (zero aspect stretching) */}
              <svg
                data-hero-word
                aria-hidden="true"
                viewBox="-6 -84 334 98"
                className="block h-[0.98em] w-[3.34em] overflow-visible motion-safe:opacity-0"
              >
                <defs>
                  <mask
                    id="owais-write-mask"
                    maskUnits="userSpaceOnUse"
                    x="-16"
                    y="-96"
                    width="360"
                    height="122"
                  >
                    <g
                      fill="none"
                      stroke="white"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      {/* O (x≈4..88, y≈-74..0): counterclockwise loop */}
                      <path
                        data-write-stroke="O"
                        pathLength={100}
                        strokeDasharray="106 110"
                        strokeDashoffset={108}
                        strokeWidth="22"
                        d="M 56 -66 C 24 -68 12 -46 14 -22 C 16 -4 44 0 66 -12 C 80 -22 80 -54 58 -66 L 34 -64"
                      />
                      {/* w (x≈92..170): down-up-down-up covering full top corners */}
                      <path
                        data-write-stroke="w"
                        pathLength={100}
                        strokeDasharray="106 110"
                        strokeDashoffset={108}
                        strokeWidth="24"
                        d="M 96 -46 L 109 -5 L 132 -45 L 145 -5 L 169 -46"
                      />
                      {/* a (x≈171..222): arch hook -> right stem -> crossbar -> lower bowl */}
                      <path
                        data-write-stroke="a"
                        pathLength={100}
                        strokeDasharray="106 110"
                        strokeDashoffset={108}
                        strokeWidth="24"
                        d="M 181 -40 C 196 -50 216 -48 216 -29 L 212 -4 L 214 -22 L 184 -20 C 174 -15 178 -4 196 -5 L 212 -10"
                      />
                      {/* i (x≈226..252): clean downward stem then dot */}
                      <path
                        data-write-stroke="i-stem"
                        pathLength={100}
                        strokeDasharray="106 110"
                        strokeDashoffset={108}
                        strokeWidth="21"
                        d="M 239 -47 L 231 -2"
                      />
                      <path
                        data-write-stroke="i-dot"
                        pathLength={100}
                        strokeDasharray="106 110"
                        strokeDashoffset={108}
                        strokeWidth="22"
                        d="M 244 -71 L 241 -58"
                      />
                      {/* s (x≈248..296): smooth top-to-bottom S curve */}
                      <path
                        data-write-stroke="s"
                        pathLength={100}
                        strokeDasharray="106 110"
                        strokeDashoffset={108}
                        strokeWidth="22"
                        d="M 288 -38 C 276 -49 256 -47 259 -32 C 263 -21 286 -21 284 -9 C 281 1 258 0 250 -10"
                      />
                      {/* . (x≈298..320, y≈-16..0): final period tap */}
                      <path
                        data-write-stroke="dot"
                        pathLength={100}
                        strokeDasharray="106 110"
                        strokeDashoffset={108}
                        strokeWidth="22"
                        d="M 308 -13 L 306 2"
                      />
                    </g>
                  </mask>
                </defs>
                <text
                  x="0"
                  y="0"
                  fill="#141414"
                  fontSize="100"
                  fontWeight="800"
                  fontStyle="italic"
                  letterSpacing="-4.5"
                  mask="url(#owais-write-mask)"
                  style={{ fontFamily: "inherit" }}
                >
                  Owais.
                </text>
              </svg>
              <span
                data-hero-underline
                className="pointer-events-none absolute -bottom-4 left-[1%] block h-6 w-[94%] motion-safe:opacity-0 sm:-bottom-5 sm:h-8 lg:-bottom-6 lg:h-9"
              >
                <BrushUnderline className="h-full w-full" />
              </span>
            </span>
          </h1>
          <PixelRoleMorph />
        </div>

        {/* Right Side: Grounded Mascot + Chair Positioning Container */}
        <div className="relative mt-auto flex w-full flex-1 items-end justify-center lg:mt-0 lg:h-full lg:w-[60%]">
          <div
            ref={mascotContainerRef}
            data-scene-layer="mascot"
            className="relative z-20 mt-4 w-[min(84vw,370px)] sm:w-[min(60vw,430px)] lg:absolute lg:bottom-[2vh] lg:left-[3%] lg:mt-0 lg:h-[85vh] lg:max-h-[840px] lg:w-auto lg:aspect-[1122/1402] will-change-transform"
          >
            <div
              data-mascot-entrance
              className="relative h-full w-full motion-safe:opacity-0"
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
      </div>

      {/* Independent Desk, Lamp, Plant & Mug Environment */}
      <DeskEnvironment deskGroupRef={activeDeskRef} />
    </section>
  );
}
