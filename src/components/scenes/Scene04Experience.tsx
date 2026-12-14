"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { useGSAP } from "@gsap/react";
import {
  EXPERIENCE_CONTENT,
  type ChapterArtKind,
  type ExperienceChapter,
} from "@/data/experience";
import { BrushUnderline } from "./EditorialVectors";
import { Scene05Contact } from "./Scene05Contact";

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin, MotionPathPlugin, useGSAP);

// Smooth S-curved 8-stop trail extending naturally downward into Contact
const DESKTOP_EXPERIENCE_PATH =
  "M 500 12 C 460 58, 430 82, 430 120 C 430 205, 570 290, 570 380 C 570 470, 430 550, 430 640 C 430 732, 570 818, 570 910 C 570 1005, 430 1090, 430 1185 C 430 1275, 570 1352, 570 1445 C 570 1538, 430 1622, 430 1715 C 430 1805, 570 1875, 570 1965 C 570 2018, 520 2046, 500 2080";

function ChapterIllustration({ kind }: { kind: ChapterArtKind }) {
  if (kind === "grad-cap-terminal") {
    return (
      <svg viewBox="0 0 76 64" fill="none" className="h-14 w-16" aria-hidden="true">
        {/* Books stack */}
        <rect x="8" y="44" width="38" height="9" rx="2.2" fill="#c9e4b2" stroke="#141414" strokeWidth="2" />
        <rect x="11" y="35" width="34" height="9" rx="2.2" fill="#fbf8ec" stroke="#141414" strokeWidth="2" />
        {/* Graduation cap */}
        <path d="M28 11L7 19.5l21 8.5 21-8.5L28 11z" fill="#2c4926" stroke="#141414" strokeWidth="2" strokeLinejoin="round" />
        <path d="M17 23.5v7c0 2.6 4.9 4.5 11 4.5s11-1.9 11-4.5v-7" fill="#8ec07a" stroke="#141414" strokeWidth="1.9" strokeLinejoin="round" />
        <path d="M45 21v9" stroke="#d8a836" strokeWidth="2" strokeLinecap="round" />
        <circle cx="45" cy="31" r="2" fill="#e8bf4c" stroke="#141414" strokeWidth="1.3" />
        {/* Miniature terminal beside books */}
        <rect x="44" y="34" width="26" height="20" rx="3.5" fill="#181b17" stroke="#141414" strokeWidth="2" />
        <path d="M49 41l4 3-4 3M55 47h7" stroke="#c9e4b2" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (kind === "bulb-sparks") {
    return (
      <svg viewBox="0 0 72 64" fill="none" className="h-14 w-16" aria-hidden="true">
        {/* Hand-drawn sparks */}
        <path d="M16 18l-5-4M13 28H7M56 18l5-4M59 28h6M36 9V4" stroke="#45983a" strokeWidth="2.1" strokeLinecap="round" />
        {/* Light bulb */}
        <path d="M36 14c-8.3 0-14 6.2-14 13.4 0 4.9 2.7 8.4 6 11.4 1.6 1.5 2.5 3.6 2.8 6.2h10.4c.3-2.6 1.2-4.7 2.8-6.2 3.3-3 6-6.5 6-11.4C50 20.2 44.3 14 36 14z" fill="#fbf6cf" stroke="#141414" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M32 32l4-6 4 6M36 26v12" stroke="#45983a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="30.5" y="45" width="11" height="4.5" rx="1.5" fill="#c9e4b2" stroke="#141414" strokeWidth="1.8" />
        <rect x="32" y="50" width="8" height="3.5" rx="1.5" fill="#8ec07a" stroke="#141414" strokeWidth="1.7" />
      </svg>
    );
  }

  if (kind === "cloud-processor") {
    return (
      <svg viewBox="0 0 72 64" fill="none" className="h-14 w-16" aria-hidden="true">
        {/* Cloud */}
        <path d="M23 30h28a8 8 0 0 0 1.4-15.8A12 12 0 0 0 29 12a10 10 0 0 0-6 18z" fill="#fbf8ec" stroke="#141414" strokeWidth="2.1" strokeLinejoin="round" />
        {/* Connection bridge */}
        <path d="M36 30v8" stroke="#45983a" strokeWidth="2.2" strokeDasharray="2.5 2" strokeLinecap="round" />
        {/* AI Processor */}
        <path d="M29 35v3M36 35v3M43 35v3M29 56v3M36 56v3M43 56v3M21 43h3M21 50h3M48 43h3M48 50h3" stroke="#141414" strokeWidth="1.8" strokeLinecap="round" />
        <rect x="24" y="38" width="24" height="18" rx="4" fill="#c9e4b2" stroke="#141414" strokeWidth="2.1" />
        <path d="M36 42l1.4 2.8 2.8 1.2-2.8 1.2-1.4 2.8-1.3-2.8-2.8-1.2 2.8-1.2 1.3-2.8z" fill="#2c4926" />
      </svg>
    );
  }

  if (kind === "trophy-gold") {
    return (
      <svg viewBox="0 0 72 64" fill="none" className="h-14 w-16" aria-hidden="true">
        {/* Celebratory ink strokes */}
        <path d="M12 14l4 3M60 14l-4 3M10 34l4-1M62 34l-4-1M36 5v4" stroke="#45983a" strokeWidth="2" strokeLinecap="round" />
        <circle cx="36" cy="28" r="22" fill="#e9c457" fillOpacity="0.18" />
        {/* Handles */}
        <path d="M22 17h-5.5c-2.3 0-3.8 2-3.3 4.8.9 5 4.6 8 9.8 8.6" stroke="#141414" strokeWidth="2.1" strokeLinecap="round" />
        <path d="M50 17h5.5c2.3 0 3.8 2 3.3 4.8-.9 5-4.6 8-9.8 8.6" stroke="#141414" strokeWidth="2.1" strokeLinecap="round" />
        {/* Gold manga cup */}
        <path d="M22 13h28v13c0 8.5-6.2 14.5-14 14.5S22 34.5 22 26V13z" fill="#efc852" stroke="#141414" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M26 17h7v12c0 3 1 5.5 2 7.5" stroke="#fff7d4" strokeWidth="2" strokeLinecap="round" />
        <path d="M36 20l1.6 3.3 3.6.5-2.6 2.5.6 3.6L36 28.2l-3.2 1.7.6-3.6-2.6-2.5 3.6-.5L36 20z" fill="#45983a" stroke="#141414" strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M36 40.5v8.5" stroke="#141414" strokeWidth="2.4" />
        <rect x="26" y="49" width="20" height="5.5" rx="2" fill="#2c4926" stroke="#141414" strokeWidth="2" />
        <rect x="22" y="54.5" width="28" height="4.5" rx="1.8" fill="#c9e4b2" stroke="#141414" strokeWidth="2" />
      </svg>
    );
  }

  if (kind === "letter-seal") {
    return (
      <svg viewBox="0 0 72 64" fill="none" className="h-14 w-16" aria-hidden="true">
        {/* Sheet */}
        <rect x="14" y="10" width="44" height="44" rx="5" fill="#fbf8ec" stroke="#141414" strokeWidth="2.2" />
        <path d="M22 21h28M22 28h28M22 35h18" stroke="#141414" strokeWidth="2" strokeLinecap="round" />
        <path d="M22 44c5-2 9-2 13 0" stroke="#45983a" strokeWidth="2" strokeLinecap="round" />
        {/* Subtle gold seal & ribbon */}
        <path d="M46 43l-2.5 8 4.5-2.5 4.5 2.5-2.5-8" fill="#45983a" stroke="#141414" strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="48" cy="40" r="6.5" fill="#efc852" stroke="#141414" strokeWidth="1.8" />
        <circle cx="48" cy="40" r="2.6" fill="#fbf8ec" />
      </svg>
    );
  }

  if (kind === "backend-diagram") {
    return (
      <svg viewBox="0 0 72 64" fill="none" className="h-14 w-16" aria-hidden="true">
        {/* Miniature architecture links */}
        <path d="M22 22h11M39 22h11M36 29v9" stroke="#45983a" strokeWidth="2" strokeLinecap="round" />
        {/* Terminal node */}
        <rect x="7" y="12" width="16" height="16" rx="3" fill="#181b17" stroke="#141414" strokeWidth="1.9" />
        <path d="M11 18l3 2.5-3 2.5" stroke="#c9e4b2" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        {/* Central AI router node */}
        <rect x="29" y="12" width="14" height="16" rx="3" fill="#c9e4b2" stroke="#141414" strokeWidth="1.9" />
        <circle cx="36" cy="20" r="3" fill="#2c4926" />
        {/* API node */}
        <rect x="49" y="12" width="16" height="16" rx="3" fill="#fbf8ec" stroke="#141414" strokeWidth="1.9" />
        <path d="M53 18h8M53 22h6" stroke="#141414" strokeWidth="1.7" strokeLinecap="round" />
        {/* Database / service tier */}
        <rect x="20" y="38" width="32" height="15" rx="4" fill="#fbf8ec" stroke="#141414" strokeWidth="2" />
        <circle cx="28" cy="45.5" r="2.2" fill="#45983a" />
        <path d="M34 45.5h12" stroke="#141414" strokeWidth="1.9" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === "laptop-folders") {
    return (
      <svg viewBox="0 0 76 64" fill="none" className="h-14 w-16" aria-hidden="true">
        {/* Miniature project folders around laptop */}
        <rect x="6" y="12" width="16" height="12" rx="2.5" fill="#c9e4b2" stroke="#141414" strokeWidth="1.7" />
        <rect x="30" y="7" width="16" height="12" rx="2.5" fill="#fbf8ec" stroke="#141414" strokeWidth="1.7" />
        <rect x="54" y="12" width="16" height="12" rx="2.5" fill="#c9e4b2" stroke="#141414" strokeWidth="1.7" />
        {/* Laptop */}
        <rect x="16" y="24" width="44" height="25" rx="3.2" fill="#181b17" stroke="#141414" strokeWidth="2.1" />
        <path d="M31 33l-4.5 3.5L31 40M45 33l4.5 3.5L45 40M40 31l-4 11" stroke="#c9e4b2" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10 49h56l-3 5H13l-3-5z" fill="#fbf8ec" stroke="#141414" strokeWidth="2.1" strokeLinejoin="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 76 64" fill="none" className="h-14 w-16" aria-hidden="true">
      {/* Terminal */}
      <rect x="10" y="21" width="27" height="23" rx="4" fill="#181b17" stroke="#141414" strokeWidth="2" />
      <path d="M15 29.5l4 3-4 3M21 35.5h7" stroke="#c9e4b2" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      {/* Mini AI Robot */}
      <path d="M51 12v5" stroke="#141414" strokeWidth="2" strokeLinecap="round" />
      <circle cx="51" cy="10.5" r="2.3" fill="#45983a" stroke="#141414" strokeWidth="1.5" />
      <rect x="41" y="17" width="20" height="16" rx="5" fill="#fbf8ec" stroke="#141414" strokeWidth="2" />
      <circle cx="47.5" cy="24.5" r="1.8" fill="#141414" />
      <circle cx="54.5" cy="24.5" r="1.8" fill="#141414" />
      <path d="M48 28.5c2 1.2 4 1.2 6 0" stroke="#45983a" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="44" y="34" width="14" height="11" rx="3.5" fill="#c9e4b2" stroke="#141414" strokeWidth="2" />
      {/* Growing leaf */}
      <path d="M36 53V44c0-4 3-7 7-8-1 5-3.5 8-7 8" fill="#45983a" stroke="#141414" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M10 53h56" stroke="#141414" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function ChapterCard({
  chapter,
  align,
}: {
  chapter: ExperienceChapter;
  align: "left" | "right";
}) {
  const isRightAlignedText = align === "left";
  const isTrophy = chapter.art === "trophy-gold";

  return (
    <article
      data-journey-stop={chapter.id}
      className={`relative flex flex-col ${
        isRightAlignedText ? "lg:items-end lg:text-right" : "lg:items-start lg:text-left"
      }`}
    >
      {/* Chapter Illustration + Metadata Row */}
      <div
        className={`flex items-center gap-3.5 ${
          isRightAlignedText ? "lg:flex-row-reverse" : ""
        }`}
      >
        <div
          className={`shrink-0 rounded-2xl border p-1.5 ${
            isTrophy
              ? "border-[#d8a836]/70 bg-[#fdf7e2] shadow-[0_8px_20px_rgba(216,168,54,0.2)]"
              : "border-[#2c4926]/14 bg-[#fbf8ec]/88"
          }`}
        >
          <ChapterIllustration kind={chapter.art} />
        </div>

        <div className={isRightAlignedText ? "lg:text-right" : "text-left"}>
          <div className="text-[10.5px] font-bold tracking-[0.15em] text-[#45983a] uppercase">
            {chapter.chapterLabel}
          </div>
          <div className="mt-0.5 text-[11px] font-semibold tracking-[0.03em] text-[#2c4926]/78">
            {chapter.period ? `${chapter.organization} · ${chapter.period}` : chapter.organization}
          </div>
        </div>
      </div>

      {/* Headline & Role */}
      <h3 className="mt-3 text-[clamp(1.34rem,2.05vw,1.7rem)] leading-[1.12] font-extrabold italic tracking-[-0.03em] text-[#141414]">
        {chapter.headline}
      </h3>
      <p className="mt-1 text-sm font-bold text-[#2c4926]">{chapter.roleTitle}</p>

      {/* Summary */}
      <p className="mt-2.5 max-w-[46ch] text-[0.94rem] leading-[1.64] text-[#222520]/88">
        {chapter.summary}
      </p>

      {/* Chapter 04 Prominent First Prize Callout + Bower Runner-Up */}
      {chapter.featuredAward ? (
        <div className="mt-3.5 w-full max-w-[46ch] overflow-hidden rounded-2xl border-2 border-[#141414] bg-[linear-gradient(160deg,#fffdf5_0%,#f7efcf_58%,#e7f1da_100%)] p-3.5 text-left shadow-[0_12px_26px_rgba(44,73,38,0.12)]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#141414] bg-[#efc852] px-2.5 py-0.5 text-xs font-extrabold text-[#141414]">
              {chapter.featuredAward.badge}
            </span>
            <span className="text-xs font-extrabold tracking-tight text-[#2c4926]">
              {chapter.featuredAward.prize}
            </span>
          </div>
          <div className="mt-2 text-sm font-extrabold text-[#141414]">
            {chapter.featuredAward.event}
          </div>
          <div className="mt-2.5 border-t border-[#141414]/14 pt-2">
            <div className="text-xs font-bold text-[#2c4926]">
              {chapter.featuredAward.secondaryTitle}
            </div>
            <p className="mt-0.5 text-[11.5px] leading-[1.48] text-[#222520]/82">
              {chapter.featuredAward.secondaryNote}
            </p>
          </div>
        </div>
      ) : null}

      {/* Chapter 02 Verified Responsibilities */}
      {chapter.highlights?.length ? (
        <ul className="mt-3 w-full space-y-1.5 border-t border-[#2c4926]/14 pt-2.5">
          {chapter.highlights.map((h) => (
            <li
              key={h}
              className={`flex items-start gap-2 text-[12.6px] leading-[1.48] text-[#262924]/82 ${
                isRightAlignedText ? "lg:flex-row-reverse" : ""
              }`}
            >
              <span
                aria-hidden="true"
                className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#45983a]"
              />
              <span>{h}</span>
            </li>
          ))}
        </ul>
      ) : null}

      {/* Chapter 07 Featured Products Strip */}
      {chapter.featuredProjects?.length ? (
        <div className="mt-3.5 grid w-full max-w-[48ch] grid-cols-1 gap-1.5 border-t border-[#2c4926]/14 pt-3 sm:grid-cols-2">
          {chapter.featuredProjects.map((fp) => (
            <div
              key={fp.name}
              className="rounded-xl border border-[#141414]/14 bg-[#fbf8ec]/92 px-3 py-2 text-left"
            >
              <div className="text-xs font-extrabold text-[#141414]">{fp.name}</div>
              <div className="mt-0.5 text-[11px] leading-[1.38] text-[#2c2e29]/82">
                {fp.note}
              </div>
            </div>
          ))}
        </div>
      ) : null}

      {/* Tags */}
      <div
        className={`mt-3.5 flex flex-wrap gap-1.5 ${
          isRightAlignedText ? "lg:justify-end" : "justify-start"
        }`}
      >
        {chapter.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-[#141414]/18 bg-[#fbf8ec]/90 px-2.5 py-0.5 text-[10.5px] font-semibold text-[#1d281b]"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}

/**
 * Scene 04 — Experience ("Experience.") + Continuous Green Trail into Contact.
 * Eight structured chapters along a scroll-drawn S-curve trail on desktop
 * and a left-edge ink rail on mobile.
 */
export function Scene04Experience() {
  const rootRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const finaleStageRef = useRef<HTMLDivElement>(null);
  const contactWallRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop scrubbed DrawSVG trail + MotionPath traveler + milestone reveals
      mm.add(
        {
          isDesktop: "(min-width: 1024px)",
          noReduce: "(prefers-reduced-motion: no-preference)",
        },
        (context) => {
          const { isDesktop, noReduce } = context.conditions ?? {};
          if (!isDesktop || !noReduce) return;

          gsap.fromTo(
            "[data-journey-header]",
            { y: 24, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.65,
              ease: "power3.out",
              scrollTrigger: {
                trigger: "[data-journey-header]",
                start: "top 82%",
                toggleActions: "play none none reverse",
              },
            }
          );

          gsap.fromTo(
            "#experience [data-draw-underline]",
            { drawSVG: "0% 0%" },
            {
              drawSVG: "0% 100%",
              duration: 0.55,
              stagger: 0.08,
              ease: "power2.out",
              scrollTrigger: {
                trigger: "[data-journey-header]",
                start: "top 80%",
                toggleActions: "play none none reverse",
              },
            }
          );

          const activePath = "#journey-active-path";
          const traveler = "#journey-traveler";
          gsap.set(activePath, { drawSVG: "0% 0%" });

          const trailTl = gsap.timeline({
            scrollTrigger: {
              trigger: trackRef.current,
              start: "top 68%",
              end: "bottom 72%",
              scrub: 0.35,
            },
          });

          trailTl
            .to(activePath, { drawSVG: "0% 100%", ease: "none", duration: 1 }, 0)
            .to(
              traveler,
              {
                motionPath: {
                  path: activePath,
                  align: activePath,
                  alignOrigin: [0.5, 0.5],
                },
                ease: "none",
                duration: 1,
              },
              0
            );

          const cards = gsap.utils.toArray<HTMLElement>("[data-journey-card]");
          cards.forEach((card, i) => {
            const side = i % 2 === 0 ? -24 : 24;
            const node = document.querySelector(`[data-journey-node="${i}"]`);
            gsap.set(card, { x: side, autoAlpha: 0.18 });
            if (node) gsap.set(node, { scale: 0.72, opacity: 0.45 });

            ScrollTrigger.create({
              trigger: card,
              start: "top 75%",
              onEnter: () => {
                gsap.to(card, {
                  x: 0,
                  autoAlpha: 1,
                  duration: 0.55,
                  ease: "power3.out",
                });
                if (node) {
                  gsap.to(node, {
                    scale: 1.12,
                    opacity: 1,
                    duration: 0.38,
                    ease: "back.out(2.2)",
                  });
                }
              },
              onLeaveBack: () => {
                gsap.to(card, {
                  x: side,
                  autoAlpha: 0.18,
                  duration: 0.4,
                  ease: "power2.inOut",
                });
                if (node) {
                  gsap.to(node, {
                    scale: 0.72,
                    opacity: 0.45,
                    duration: 0.3,
                  });
                }
              },
            });
          });

          // Finale rising dark blurred glass wall covering full screen over "Still learning" trail
          if (finaleStageRef.current && contactWallRef.current) {
            gsap.set(contactWallRef.current, { y: 0, yPercent: 100 });
            gsap.set("[data-contact-mascot]", { y: 34, autoAlpha: 0.72 });
            gsap.set("[data-contact-stagger]", { y: 20, autoAlpha: 0 });
            gsap.set("#contact [data-draw-underline]", { drawSVG: "0% 0%" });

            const wallTl = gsap.timeline({
              scrollTrigger: {
                id: "contact-wall",
                trigger: finaleStageRef.current,
                start: "top top",
                end: "bottom bottom",
                scrub: 0.45,
                onUpdate: (self) => {
                  window.dispatchEvent(
                    new CustomEvent("portfolio:section-change", {
                      detail: {
                        section: self.progress >= 0.4 ? "contact" : "experience",
                      },
                    })
                  );
                },
                onLeaveBack: () => {
                  window.dispatchEvent(
                    new CustomEvent("portfolio:section-change", {
                      detail: { section: "experience" },
                    })
                  );
                },
              },
            });

            wallTl
              .to(
                contactWallRef.current,
                { yPercent: 0, duration: 0.72, ease: "power2.inOut" },
                0
              )
              .to(
                "[data-contact-mascot]",
                { y: 0, autoAlpha: 1, duration: 0.56, ease: "power3.out" },
                0.14
              )
              .to(
                "[data-contact-stagger]",
                {
                  y: 0,
                  autoAlpha: 1,
                  duration: 0.42,
                  stagger: 0.055,
                  ease: "power3.out",
                },
                0.22
              )
              .to(
                "#contact [data-draw-underline]",
                {
                  drawSVG: "0% 100%",
                  duration: 0.36,
                  stagger: 0.05,
                  ease: "power2.out",
                },
                0.38
              )
              .to({}, { duration: 0.28 }, 0.72);
          }
        }
      );

      // Mobile vertical rail + sequential milestone reveal
      mm.add(
        {
          isMobile: "(max-width: 1023px)",
          noReduce: "(prefers-reduced-motion: no-preference)",
        },
        (context) => {
          const { isMobile, noReduce } = context.conditions ?? {};
          if (!isMobile || !noReduce) return;

          gsap.fromTo(
            "#journey-mobile-rail",
            { scaleY: 0, transformOrigin: "top center" },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: "[data-journey-mobile-list]",
                start: "top 76%",
                end: "bottom 75%",
                scrub: 0.25,
              },
            }
          );

          const mCards = gsap.utils.toArray<HTMLElement>(
            "[data-journey-mobile-card]"
          );
          mCards.forEach((card) => {
            gsap.fromTo(
              card,
              { y: 20, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.45,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: card,
                  start: "top 84%",
                  toggleActions: "play none none reverse",
                },
              }
            );
          });
        }
      );

      // Keep Navbar active indicator synced across Experience & Contact
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 44%",
        end: "bottom 42%",
        onEnter: () => {
          window.dispatchEvent(
            new CustomEvent("portfolio:section-change", {
              detail: { section: "experience" },
            })
          );
        },
        onEnterBack: () => {
          window.dispatchEvent(
            new CustomEvent("portfolio:section-change", {
              detail: { section: "experience" },
            })
          );
        },
        onLeaveBack: () => {
          const st = ScrollTrigger.getById("scene-narrative");
          const p = st ? st.progress : 1;
          window.dispatchEvent(
            new CustomEvent("portfolio:section-change", {
              detail: { section: p >= 0.72 ? "work" : p >= 0.3 ? "about" : "home" },
            })
          );
        },
      });

      // Mobile / reduced-motion Contact active nav sync
      mm.add("(max-width: 1023px), (prefers-reduced-motion: reduce)", () => {
        ScrollTrigger.create({
          trigger: "#contact",
          start: "top 72%",
          onEnter: () => {
            window.dispatchEvent(
              new CustomEvent("portfolio:section-change", {
                detail: { section: "contact" },
              })
            );
          },
          onLeaveBack: () => {
            window.dispatchEvent(
              new CustomEvent("portfolio:section-change", {
                detail: { section: "experience" },
              })
            );
          },
        });
      });
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef} className="relative w-full overflow-x-clip">
      <section
        id="experience"
        ref={sectionRef}
        aria-label="Experience"
        className="relative w-full overflow-x-clip border-t border-[#2c4926]/10 bg-transparent pt-24 pb-8 sm:pt-28 sm:pb-10"
      >
      {/* Smooth top wash dissolving from Scene 03 floor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#dfd3b2]/35 to-transparent"
      />

      {/* Ambient corner foliage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        <div className="absolute top-[10%] -left-16 h-[42vh] w-[36vw] rounded-full bg-[radial-gradient(circle,rgba(196,222,184,0.22)_0%,rgba(196,222,184,0)_70%)] blur-2xl" />
        <div className="absolute right-[-10%] bottom-[26%] h-[44vh] w-[38vw] rounded-full bg-[radial-gradient(circle,rgba(196,222,184,0.2)_0%,rgba(196,222,184,0)_70%)] blur-2xl" />

        <div className="absolute -top-4 -right-5 hidden w-[clamp(145px,18vw,250px)] -scale-x-100 opacity-70 lg:block">
          <img
            src="/assets/scene-01/leaves-top-left.webp"
            alt=""
            width={867}
            height={515}
            loading="lazy"
            className="animate-leaf-sway-top block h-auto w-full object-contain"
          />
        </div>
        <div className="absolute -bottom-5 -left-5 hidden w-[clamp(160px,19vw,265px)] opacity-75 lg:block">
          <img
            src="/assets/scene-01/leaves-bottom-left.webp"
            alt=""
            width={947}
            height={659}
            loading="lazy"
            className="animate-leaf-sway-bottom block h-auto w-full object-contain"
          />
        </div>
      </div>

      {/* Centered Editorial Heading: "Experience." */}
      <div
        data-journey-header
        className="relative z-10 mx-auto max-w-2xl px-6 text-center"
      >
        <div className="mb-3 inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.22em] text-[#2c4926]/78 uppercase">
          <span className="h-px w-6 bg-[#45983a]/70" aria-hidden="true" />
          <span>04</span>
          <span className="h-px w-6 bg-[#45983a]/70" aria-hidden="true" />
        </div>

        <h2 className="relative block text-[clamp(2.65rem,6vw,4.3rem)] leading-[0.98] font-extrabold italic tracking-[-0.04em] text-[#141414]">
          <span className="relative inline-block">
            {EXPERIENCE_CONTENT.heading}
            <BrushUnderline className="pointer-events-none absolute -bottom-3.5 left-[2%] h-4 w-[98%] sm:-bottom-4 sm:h-5" />
          </span>
        </h2>

        <p className="mt-5 text-[clamp(1rem,1.35vw,1.18rem)] font-medium italic text-[#2c2e29]/86">
          {EXPERIENCE_CONTENT.subtitle}
        </p>
      </div>

      {/* DESKTOP: 8-Chapter S-Curve SVG Trail */}
      <div
        ref={trackRef}
        className="relative z-10 mx-auto mt-14 hidden w-full max-w-[1160px] px-8 lg:block"
      >
        <div className="relative h-[2060px] w-full">
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 2080"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          >
            {/* Dashed pre-drawn guide route */}
            <path
              d={DESKTOP_EXPERIENCE_PATH}
              fill="none"
              stroke="#2c4926"
              strokeOpacity="0.16"
              strokeWidth="2.5"
              strokeDasharray="6 9"
              strokeLinecap="round"
            />
            {/* Active scroll-drawn green brush trail */}
            <path
              id="journey-active-path"
              d={DESKTOP_EXPERIENCE_PATH}
              fill="none"
              stroke="#45983a"
              strokeWidth="4.2"
              strokeLinecap="round"
            />

            {/* Milestone dots */}
            {EXPERIENCE_CONTENT.chapters.map((c, idx) => (
              <g
                key={c.id}
                data-journey-node={idx}
                transform={`translate(${c.nodeX}, ${c.nodeY})`}
              >
                <circle r="15" fill={c.art === "trophy-gold" ? "#efc852" : "#c9e4b2"} fillOpacity="0.45" />
                <circle
                  r="8"
                  fill="#fbf8ec"
                  stroke="#141414"
                  strokeWidth="2.3"
                />
                <circle
                  r="3.4"
                  fill={c.art === "trophy-gold" ? "#d8a836" : "#45983a"}
                />
              </g>
            ))}

            {/* Traveler badge gliding smoothly along the path tip */}
            <g id="journey-traveler">
              <circle
                r="15"
                fill="#fbf8ec"
                stroke="#141414"
                strokeWidth="2.4"
              />
              <path
                d="M0 -7.5L2.2 -2.2L7.5 0L2.2 2.2L0 7.5L-2.2 2.2L-7.5 0L-2.2 -2.2Z"
                fill="#45983a"
              />
            </g>
          </svg>

          {/* Alternating Left & Right Chapter Blocks */}
          {EXPERIENCE_CONTENT.chapters.map((c) => {
            const isLeft = c.side === "left";
            return (
              <div
                key={c.id}
                data-journey-card={c.id}
                style={{ top: c.topPercent }}
                className={`absolute w-[40%] -translate-y-1/2 will-change-transform ${
                  isLeft ? "left-[0.5%]" : "right-[0.5%]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-[26px] hidden h-px w-7 bg-[#2c4926]/22 xl:block ${
                    isLeft ? "-right-9" : "-left-9"
                  }`}
                />
                <ChapterCard chapter={c} align={c.side} />
              </div>
            );
          })}
        </div>
      </div>

      {/* MOBILE & TABLET (< 1024px): Clean Vertical Green Trail */}
      <div
        data-journey-mobile-list
        className="relative z-10 mx-auto mt-12 max-w-xl px-6 lg:hidden"
      >
        <div className="relative pl-9">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-4 left-[13px] w-[2px] border-l-2 border-dashed border-[#2c4926]/20"
          />
          <div
            id="journey-mobile-rail"
            aria-hidden="true"
            className="absolute top-2 bottom-4 left-[12.5px] w-[3px] rounded-full bg-[#45983a]"
          />

          <div className="space-y-12">
            {EXPERIENCE_CONTENT.chapters.map((c) => (
              <div key={c.id} data-journey-mobile-card className="relative">
                <span
                  aria-hidden="true"
                  className="absolute top-2 -left-[31px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#141414] bg-[#fbf8ec]"
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      c.art === "trophy-gold" ? "bg-[#d8a836]" : "bg-[#45983a]"
                    }`}
                  />
                </span>
                <ChapterCard chapter={c} align="right" />
              </div>
            ))}
          </div>
        </div>
      </div>
      </section>

      {/* Full-screen Dark Blurred Glass Wall Finale rising over "Still learning" trail */}
      <div
        ref={finaleStageRef}
        className="relative z-20 w-full lg:h-[215dvh]"
      >
        <div className="relative w-full lg:sticky lg:top-0 lg:h-dvh lg:overflow-hidden">
          {/* Background canvas behind the glass wall: Continuous Green Ink Trail + Closing Words */}
          <div className="relative z-10 flex w-full flex-col items-center justify-center px-6 pt-6 pb-20 text-center lg:h-full lg:py-0">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[-4%] left-[-4%] hidden w-[clamp(170px,20vw,280px)] opacity-75 lg:block"
            >
              <img
                src="/assets/scene-01/leaves-bottom-left.webp"
                alt=""
                width={947}
                height={659}
                loading="lazy"
                className="animate-leaf-sway-bottom block h-auto w-full object-contain"
              />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-[-4%] bottom-[8%] hidden h-[40vh] w-[34vw] rounded-full bg-[radial-gradient(circle,rgba(196,222,184,0.3)_0%,rgba(196,222,184,0)_72%)] blur-2xl lg:block"
            />

            <div
              aria-hidden="true"
              className="h-24 w-[3px] bg-gradient-to-b from-[#45983a] via-[#45983a]/75 to-[#45983a]/35"
            />
            <p className="mt-5 text-lg font-extrabold italic tracking-[-0.02em] text-[#141414] sm:text-xl lg:text-2xl">
              {EXPERIENCE_CONTENT.closingPrimary}
            </p>
            <p className="mt-1.5 text-sm font-medium italic text-[#2c4926]/85 sm:text-base">
              {EXPERIENCE_CONTENT.closingSecondary}
            </p>
            <div
              aria-hidden="true"
              className="mt-5 h-28 w-[2.5px] border-l-[2.5px] border-dashed border-[#45983a]/65"
            />
          </div>

          <Scene05Contact contactWallRef={contactWallRef} />
        </div>
      </div>
    </div>
  );
}
