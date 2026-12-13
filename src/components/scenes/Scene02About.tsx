import React from "react";
import { ABOUT_CONTENT } from "@/data/about";
import {
  BrushUnderline,
  SageCircleSurface,
  Scene02Atmosphere,
} from "./EditorialVectors";

interface Scene02AboutProps {
  aboutCopyRef?: React.RefObject<HTMLDivElement | null>;
  aboutAtmosphereRef?: React.RefObject<HTMLDivElement | null>;
  isStaticFallback?: boolean;
}

/**
 * Scene 02 — A Life Behind the Keyboard.
 * Left mascot stage space (scroll-scrubbed canvas on desktop, settled pose-08
 * fallback on mobile/reduced-motion), right editorial typography + About Me copy.
 */
export function Scene02About({
  aboutCopyRef,
  aboutAtmosphereRef,
  isStaticFallback = false,
}: Scene02AboutProps) {
  return (
    <section
      id={isStaticFallback ? "about-static" : "about"}
      aria-label="About Owais"
      className={
        isStaticFallback
          ? "relative flex min-h-dvh w-full items-center overflow-hidden bg-transparent pt-28 pb-16 sm:pt-28 sm:pb-20"
          : "pointer-events-none absolute inset-0 z-30 flex items-center"
      }
    >
      {isStaticFallback ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute inset-x-0 bottom-0 h-[18dvh] bg-[linear-gradient(180deg,rgba(243,235,211,0)_0%,rgba(218,204,166,0.34)_40%,rgba(205,189,146,0.52)_100%)]" />
        </div>
      ) : null}

      <Scene02Atmosphere
        atmosphereRef={aboutAtmosphereRef}
        isStaticFallback={isStaticFallback}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1460px] flex-col items-start justify-between gap-10 px-6 sm:px-10 lg:flex-row lg:items-center lg:px-14 xl:px-20">
        {/* Left side: desktop reserves space for ScrollStage canvas; static fallback renders settled pose-08 */}
        {isStaticFallback ? (
          <div className="relative flex w-full items-end justify-center lg:w-[46%]">
            <div
              aria-hidden="true"
              className="absolute top-[48%] left-1/2 h-[250px] w-[250px] -translate-x-1/2 -translate-y-1/2 sm:h-[340px] sm:w-[340px] lg:h-[min(52vh,490px)] lg:w-[min(52vh,490px)]"
            >
              <SageCircleSurface uid="about-static" />
            </div>
            <div className="relative z-10 w-[min(78vw,320px)] sm:w-[min(58vw,400px)] lg:w-full lg:max-w-[540px]">
              {/* Soft grounded floor shadow beneath static settled mascot */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-[1.5%] left-[18%] z-0 h-[5%] w-[72%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(20,22,18,0.18)_0%,rgba(20,22,18,0.05)_58%,rgba(20,22,18,0)_82%)] blur-[5px]"
              />
              <div className="relative z-10 aspect-[1320/1280] w-full">
                <img
                  src="/assets/scene-02/mascot-s2-body.webp"
                  alt="Manga-styled illustration of Owais seated comfortably on his office swivel chair"
                  width={1320}
                  height={1280}
                  loading="lazy"
                  className="relative z-10 block h-full w-full select-none object-contain"
                />
                <img
                  src="/assets/scene-02/mascot-s2-hand.webp"
                  alt=""
                  aria-hidden="true"
                  width={180}
                  height={186}
                  loading="lazy"
                  style={{
                    left: "40.000%",
                    top: "44.531%",
                    width: "13.636%",
                    height: "14.531%",
                  }}
                  className="animate-hand-idle-s2 pointer-events-none absolute z-20 block select-none object-contain"
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="hidden w-full lg:block lg:w-[48%]" aria-hidden="true" />
        )}

        {/* Right side: Editorial heading + green underline + single About Me paragraph */}
        <div
          ref={aboutCopyRef}
          data-scene-layer="about-copy"
          className={`pointer-events-auto relative z-10 w-full max-w-[600px] text-left lg:w-[51%] will-change-transform ${
            isStaticFallback ? "" : "invisible opacity-0"
          }`}
        >
          <h2
            data-about-heading
            className="flex flex-col items-start text-[clamp(2.8rem,7.2vw,4.95rem)] leading-[0.94] font-extrabold italic tracking-[-0.04em] text-[#141414]"
          >
            <span>{ABOUT_CONTENT.headingLine1}</span>
            <span className="relative mt-1 inline-block">
              {ABOUT_CONTENT.headingLine2}
              <BrushUnderline className="pointer-events-none absolute -bottom-5 left-[2%] h-5 w-[96%] sm:-bottom-6 sm:h-7" />
            </span>
          </h2>

          <p
            data-about-body
            aria-label={ABOUT_CONTENT.bio}
            className="mt-8 max-w-[44ch] text-[clamp(1.06rem,1.35vw,1.24rem)] leading-[1.7] font-normal text-[#242621]/90"
          >
            {ABOUT_CONTENT.bio.split(" ").map((word, index, words) => (
              <React.Fragment key={`${word}-${index}`}>
                <span
                  data-about-word
                  aria-hidden="true"
                  className="inline-block origin-[left_68%] will-change-transform"
                >
                  {word}
                </span>
                {index < words.length - 1 ? " " : null}
              </React.Fragment>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
