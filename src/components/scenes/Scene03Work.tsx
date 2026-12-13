"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import gsap from "gsap";
import { PROJECTS_CONTENT, type ProjectFolderItem } from "@/data/projects";
import {
  AiChipMascot,
  AiPromptSpark,
  BezierPenNib,
  BrushUnderline,
  CodeTagChip,
  SageCircleSurface,
} from "./EditorialVectors";

interface Scene03WorkProps {
  workHeaderRef?: React.RefObject<HTMLDivElement | null>;
  workFoldersRef?: React.RefObject<HTMLDivElement | null>;
  workAtmosphereRef?: React.RefObject<HTMLDivElement | null>;
  isStaticFallback?: boolean;
}

function FolderMonogram({
  type,
  compact = false,
}: {
  type: ProjectFolderItem["monogram"];
  compact?: boolean;
}) {
  const sizeCls = compact ? "h-5 w-5 sm:h-6 sm:w-6" : "h-6 w-6 sm:h-7 sm:w-7";
  if (type === "cortexflow") {
    return (
      <svg viewBox="0 0 36 36" fill="none" className={sizeCls} aria-hidden="true">
        <path
          d="M10 18h16M18 9v18M12 12l6 6 6-6"
          stroke="#141414"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="18" cy="9" r="3" fill="#45983a" stroke="#141414" strokeWidth="1.6" />
        <circle cx="9.5" cy="18" r="2.7" fill="#c9e4b2" stroke="#141414" strokeWidth="1.6" />
        <circle cx="26.5" cy="18" r="2.7" fill="#c9e4b2" stroke="#141414" strokeWidth="1.6" />
        <circle cx="18" cy="27" r="3" fill="#2f6b2c" stroke="#141414" strokeWidth="1.6" />
      </svg>
    );
  }
  if (type === "modestmuse") {
    return (
      <svg viewBox="0 0 36 36" fill="none" className={sizeCls} aria-hidden="true">
        <path
          d="M5.5 27.5l4.2-17.5 8.3 11.2 8.3-11.2 4.2 17.5"
          stroke="#141414"
          strokeWidth="2.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12.5 27.5l5.5-7 5.5 7"
          stroke="#45983a"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (type === "acceptiq") {
    return (
      <svg viewBox="0 0 36 36" fill="none" className={sizeCls} aria-hidden="true">
        <path
          d="M18 6L6 29h6.2l5.8-11.8L23.8 29H30L18 6z"
          fill="#2f6b2c"
          stroke="#141414"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <circle cx="18" cy="24.5" r="2.2" fill="#45983a" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 36 36" fill="none" className={sizeCls} aria-hidden="true">
      <circle
        cx="16.5"
        cy="16.5"
        r="8.5"
        fill="#c9e4b2"
        stroke="#141414"
        strokeWidth="2.3"
      />
      <path
        d="M22.5 22.5L29 29"
        stroke="#141414"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M13 16.5l2.3 2.3 4.5-4.8"
        stroke="#2c4926"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ProjectFolder({
  project,
  isSelected,
  isHovered,
  onHover,
  onSelect,
  compact = false,
}: {
  project: ProjectFolderItem;
  isSelected: boolean;
  isHovered: boolean;
  onHover: (hovering: boolean) => void;
  onSelect: () => void;
  compact?: boolean;
}) {
  const isHighlighted = isSelected || isHovered;
  const baseTilt = compact ? project.tiltDeg * 0.55 : project.tiltDeg;
  const baseOffsetY = compact ? 0 : project.arcOffsetY;

  return (
    <button
      type="button"
      data-project-folder={project.id}
      onClick={onSelect}
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
      aria-expanded={isSelected}
      aria-label={`Open ${project.name} project folder`}
      style={{
        transform: `translateY(${baseOffsetY}px) rotate(${baseTilt}deg)`,
      }}
      className={`group relative flex cursor-pointer flex-col items-start text-left [perspective:650px] transition-transform duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#45983a] focus-visible:ring-offset-2 ${
        compact
          ? "w-[74px] sm:w-[96px]"
          : "w-[clamp(86px,7.1vw,106px)]"
      }`}
    >
      <div
        className={`relative w-full transition-transform duration-300 ease-out ${
          isHighlighted ? "-translate-y-2.5 scale-[1.07]" : "group-hover:-translate-y-2 group-hover:scale-[1.05]"
        }`}
      >
        {/* Classic desktop folder tab (back flap) */}
        <div
          className={`relative z-0 ml-0.5 flex items-center justify-between rounded-t-lg border-2 border-b-0 border-[#141414] bg-[#c9e4b2] transition-colors duration-200 ${
            isHighlighted ? "bg-[#a7d090]" : ""
          } ${
            compact
              ? "h-[14px] w-[42px] px-1.5"
              : "h-[15px] w-[46px] px-1.5"
          }`}
        >
          <span className="text-[8px] font-bold tracking-[0.12em] text-[#1d3319]">
            {project.index}
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-[#45983a]" />
        </div>

        {/* Peeking ivory paper sheet sliding out as the folder opens */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute right-2 left-2 z-0 h-5 rounded-t-md border-2 border-[#141414]/85 bg-[#fffef9] transition-transform duration-300 ease-out ${
            isSelected
              ? "-translate-y-3.5 -rotate-3"
              : isHighlighted
                ? "-translate-y-2"
                : "top-[9px]"
          } ${isSelected || isHighlighted ? "top-[9px]" : "top-[9px]"}`}
        >
          <div className="mx-2 mt-1.5 h-[2px] w-6 rounded-full bg-[#45983a]/50" />
        </div>

        {/* Front manga-inked folder flap (hinges cleanly at bottom edge when active) */}
        <div
          style={{ transformOrigin: "bottom center" }}
          className={`relative z-10 flex w-full flex-col items-center justify-between overflow-hidden rounded-xl rounded-tl-none border-[2.2px] border-[#141414] bg-[linear-gradient(170deg,#fffef8_0%,#f7f1de_65%,#ece3c8_100%)] transition-all duration-300 ${
            compact ? "px-1.5 pt-2 pb-2.5" : "px-2 pt-2.5 pb-3"
          } ${
            isSelected
              ? "[transform:rotateX(-20deg)] shadow-[0_16px_30px_rgba(44,73,38,0.28)] ring-2 ring-[#45983a]"
              : isHighlighted
                ? "shadow-[0_14px_26px_rgba(44,73,38,0.22)] ring-1 ring-[#45983a]/60"
                : "shadow-[0_9px_18px_rgba(20,24,18,0.16)]"
          }`}
        >
          {/* Subtle bottom botanical wave strip */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 26"
            preserveAspectRatio="none"
            className={`pointer-events-none absolute inset-x-0 bottom-0 w-full ${
              compact ? "h-4" : "h-5"
            }`}
          >
            <path
              d="M0 16C28 7 54 22 86 12C102 7 112 9 120 13V26H0V16Z"
              fill="#a7d090"
              fillOpacity="0.62"
            />
            <path
              d="M0 19C36 25 72 11 120 17V26H0V19Z"
              fill="#69a259"
              fillOpacity="0.34"
            />
          </svg>

          <div className="relative z-10 flex flex-col items-center text-center">
            <FolderMonogram type={project.monogram} compact={compact} />
            <span
              className={`mt-1 font-extrabold tracking-[-0.02em] text-[#141414] ${
                compact ? "text-[11px]" : "text-[12px] xl:text-[13px]"
              }`}
            >
              {project.name}
            </span>
            <span
              className={`mt-0.5 font-semibold tracking-[0.06em] text-[#2c4926]/80 uppercase ${
                compact ? "text-[7px]" : "text-[7.5px] xl:text-[8px]"
              }`}
            >
              {project.category}
            </span>
          </div>
        </div>
      </div>
    </button>
  );
}

/**
 * Animated Opened Folder Dossier — emerges smoothly when a folder is clicked,
 * allowing switching between all 4 projects or visiting GitHub / Live deployment.
 */
function OpenedProjectDossier({
  project,
  onClose,
  onSelectByIndex,
}: {
  project: ProjectFolderItem;
  onClose: () => void;
  onSelectByIndex: (dir: -1 | 1) => void;
}) {
  const backdropRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const isClosingRef = useRef(false);

  const triggerClose = useCallback(() => {
    if (isClosingRef.current) return;
    isClosingRef.current = true;

    const prefersReduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduce || !cardRef.current || !backdropRef.current) {
      onClose();
      return;
    }

    gsap.to(cardRef.current, {
      scale: 0.82,
      y: 26,
      autoAlpha: 0,
      duration: 0.2,
      ease: "power2.in",
    });
    gsap.to(backdropRef.current, {
      autoAlpha: 0,
      duration: 0.22,
      onComplete: onClose,
    });
  }, [onClose]);

  useEffect(() => {
    const prefersReduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduce) return;

    if (backdropRef.current) {
      gsap.fromTo(
        backdropRef.current,
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 0.24, ease: "power2.out" }
      );
    }
    if (cardRef.current) {
      gsap.fromTo(
        cardRef.current,
        { scale: 0.72, y: 46, rotateX: 8, autoAlpha: 0 },
        {
          scale: 1,
          y: 0,
          rotateX: 0,
          autoAlpha: 1,
          duration: 0.42,
          ease: "back.out(1.38)",
        }
      );
    }
  }, []);

  // Animate internal dossier paper sheet smoothly when flipping Prev / Next
  useEffect(() => {
    const prefersReduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduce || !innerRef.current) return;

    const items = innerRef.current.querySelectorAll("[data-dossier-stagger]");
    gsap.fromTo(
      items,
      { y: 10, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.28,
        stagger: 0.04,
        ease: "power2.out",
      }
    );
  }, [project.id]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") triggerClose();
      if (e.key === "ArrowLeft") onSelectByIndex(-1);
      if (e.key === "ArrowRight") onSelectByIndex(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [triggerClose, onSelectByIndex]);

  return (
    <div
      ref={backdropRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.name} opened project dossier`}
      onClick={(e) => {
        if (e.target === backdropRef.current) triggerClose();
      }}
      className="pointer-events-auto fixed inset-0 z-50 flex items-center justify-center bg-[#f4edd8]/65 px-4 py-6 backdrop-blur-[6px] [perspective:1100px]"
    >
      <div
        ref={cardRef}
        data-project-dossier={project.id}
        className="relative w-full max-w-[640px] will-change-transform"
      >
        {/* Physical Folder Tab protruding cleanly at top-left */}
        <div className="relative z-0 ml-1 inline-flex items-center gap-2.5 rounded-t-xl border-[2.4px] border-b-0 border-[#141414] bg-[#c9e4b2] px-4 py-1.5 shadow-[0_-4px_12px_rgba(44,73,38,0.08)]">
          <span className="text-[11px] font-extrabold tracking-[0.18em] text-[#1c3318] uppercase">
            {project.index} — {project.category}
          </span>
          <span className="h-2 w-2 rounded-full bg-[#45983a]" />
        </div>

        {/* Secondary stacked folder paper sheet peeking behind top-right */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[24px] right-4 left-6 z-0 h-4 rounded-t-xl border-2 border-[#141414]/85 bg-[#fffef9]"
        />

        {/* Opened Dossier Main Sheet */}
        <div className="relative z-10 overflow-hidden rounded-2xl rounded-tl-none border-[2.4px] border-[#141414] bg-[linear-gradient(172deg,#fffef8_0%,#faf4e2_68%,#f1e8ce_100%)] p-6 shadow-[0_28px_64px_rgba(20,24,18,0.24)] sm:p-8">
          {/* Subtle decorative botanical wave on bottom-right corner */}
          <svg
            aria-hidden="true"
            viewBox="0 0 240 60"
            preserveAspectRatio="none"
            className="pointer-events-none absolute right-0 bottom-0 h-14 w-64 opacity-45"
          >
            <path
              d="M240 12C178 4 128 38 66 28C32 22 14 34 0 52V60H240V12Z"
              fill="#a7d090"
            />
          </svg>

          <div ref={innerRef} className="relative z-10">
            {/* Top header bar */}
            <div
              data-dossier-stagger
              className="flex items-start justify-between gap-4"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-[#141414] bg-[#f4edd8]">
                  <FolderMonogram type={project.monogram} />
                </div>
                <div>
                  <h3 className="text-2xl font-extrabold italic tracking-[-0.03em] text-[#141414] sm:text-3xl">
                    {project.name}
                  </h3>
                  <p className="text-xs font-semibold tracking-[0.04em] text-[#2c4926]/85 sm:text-sm">
                    {project.tagline}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={triggerClose}
                aria-label="Close project folder"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-[#141414]/80 bg-[#fffef8] text-base font-bold text-[#141414] transition-colors hover:bg-[#c9e4b2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#45983a]"
              >
                ×
              </button>
            </div>

            {/* Project overview */}
            <p
              data-dossier-stagger
              className="mt-5 text-[0.98rem] leading-[1.68] text-[#1f211c]/90 sm:text-[1.03rem]"
            >
              {project.summary}
            </p>

            {/* Key engineering highlights */}
            <ul
              data-dossier-stagger
              className="mt-4 space-y-2 border-t border-[#2c4926]/14 pt-4"
            >
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#242621]/88"
                >
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#45983a]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Stack tags */}
            <div
              data-dossier-stagger
              className="mt-5 flex flex-wrap items-center gap-1.5"
            >
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[#141414]/22 bg-[#fbf8ec] px-2.5 py-0.5 text-[11px] font-semibold text-[#1e291c]"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Footer actions: real GitHub + Live App + Prev/Next folder cycle */}
            <div
              data-dossier-stagger
              className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#2c4926]/14 pt-4"
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#141414] bg-[#141414] px-4 py-2 text-xs font-bold tracking-wide text-[#fbf8ec] transition-colors hover:bg-[#2c4926]"
                >
                  <span>GitHub Repo</span>
                  <span aria-hidden="true">↗</span>
                </a>
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#141414] bg-[#c9e4b2] px-4 py-2 text-xs font-bold tracking-wide text-[#141414] transition-colors hover:bg-[#b2d896]"
                  >
                    <span>Live Demo</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                ) : null}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onSelectByIndex(-1)}
                  aria-label="Previous project"
                  className="cursor-pointer rounded-full border border-[#141414]/30 bg-[#fffef8]/80 px-3 py-1.5 text-xs font-semibold text-[#141414] transition-colors hover:bg-[#e5f0d8]"
                >
                  ← Prev
                </button>
                <button
                  type="button"
                  onClick={() => onSelectByIndex(1)}
                  aria-label="Next project"
                  className="cursor-pointer rounded-full border border-[#141414]/30 bg-[#fffef8]/80 px-3 py-1.5 text-xs font-semibold text-[#141414] transition-colors hover:bg-[#e5f0d8]"
                >
                  Next →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Scene 03 — Selected Projects (Work section).
 * Centered editorial header at top, centered front-facing mascot in swivel
 * chair, left/right editorial flanks filling desktop whitespace cleanly, and
 * four interactive manga-ink project folders hovering between his widened hands.
 */
export function Scene03Work({
  workHeaderRef,
  workFoldersRef,
  workAtmosphereRef,
  isStaticFallback = false,
}: Scene03WorkProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const selectedIndex = PROJECTS_CONTENT.projects.findIndex(
    (p) => p.id === selectedId
  );
  const selectedProject =
    selectedIndex >= 0 ? PROJECTS_CONTENT.projects[selectedIndex] : null;

  const stepProject = useCallback(
    (dir: -1 | 1) => {
      if (selectedIndex < 0) return;
      const total = PROJECTS_CONTENT.projects.length;
      const next = PROJECTS_CONTENT.projects[(selectedIndex + dir + total) % total];
      setSelectedId(next.id);
    },
    [selectedIndex]
  );

  return (
    <section
      id={isStaticFallback ? "work-static" : "work"}
      aria-label="Selected Projects"
      className={
        isStaticFallback
          ? "relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden bg-transparent pt-24 pb-20 sm:pt-28"
          : "pointer-events-none absolute inset-0 z-30 flex flex-col items-center"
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

      {/* Symmetrical botanical corner leaves + light floating AI/design charms filling Work edges */}
      <div
        ref={workAtmosphereRef}
        data-scene-layer="work-atmosphere"
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${
          isStaticFallback ? "z-0" : "invisible z-10 opacity-0"
        }`}
      >
        {/* Subtle top sunlight wash */}
        <div className="absolute -top-[10%] left-1/2 h-[42vh] w-[62vw] max-w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_50%_30%,rgba(255,250,224,0.44)_0%,rgba(255,250,224,0)_72%)] blur-2xl" />

        {/* Hanging upper corner foliage */}
        <div className="absolute -top-5 -left-5 w-[clamp(145px,19vw,265px)] opacity-80 will-change-transform">
          <img
            src="/assets/scene-01/leaves-top-left.webp"
            alt=""
            width={867}
            height={515}
            loading="lazy"
            className="animate-leaf-sway-top block h-auto w-full object-contain"
          />
        </div>
        <div className="absolute -top-5 -right-5 w-[clamp(145px,19vw,265px)] -scale-x-100 opacity-80 will-change-transform">
          <img
            src="/assets/scene-01/leaves-top-left.webp"
            alt=""
            width={867}
            height={515}
            loading="lazy"
            className="animate-leaf-sway-top block h-auto w-full object-contain"
          />
        </div>

        {/* Desktop lower-corner foreground bokeh leaves & subtle floating charms */}
        {!isStaticFallback ? (
          <>
            <div className="absolute -bottom-5 -left-5 hidden w-[clamp(160px,18vw,255px)] opacity-75 lg:block will-change-transform">
              <img
                src="/assets/scene-01/leaves-bottom-left.webp"
                alt=""
                width={947}
                height={659}
                loading="lazy"
                className="animate-leaf-sway-bottom block h-auto w-full object-contain"
              />
            </div>
            <div className="absolute -right-5 -bottom-5 hidden w-[clamp(160px,18vw,255px)] -scale-x-100 opacity-75 lg:block will-change-transform">
              <img
                src="/assets/scene-01/leaves-bottom-left.webp"
                alt=""
                width={947}
                height={659}
                loading="lazy"
                className="animate-leaf-sway-bottom block h-auto w-full object-contain"
              />
            </div>

            {/* Subtle manga-ink AI & design charms floating lightly in upper-flank air */}
            <div className="absolute top-[22%] left-[12%] w-10 opacity-88 drop-shadow-[0_6px_10px_rgba(44,73,38,0.12)]">
              <AiChipMascot className="animate-charm-float-a block h-auto w-full" />
            </div>
            <div className="absolute top-[26%] left-[25%] w-8 opacity-85 drop-shadow-[0_6px_10px_rgba(44,73,38,0.11)]">
              <BezierPenNib className="animate-charm-float-b block h-auto w-full" />
            </div>
            <div className="absolute top-[23%] right-[25%] w-9 opacity-85 drop-shadow-[0_6px_10px_rgba(44,73,38,0.11)]">
              <CodeTagChip className="animate-charm-float-c block h-auto w-full" />
            </div>
            <div className="absolute top-[20%] right-[12%] w-8 opacity-85 drop-shadow-[0_6px_10px_rgba(44,73,38,0.11)]">
              <AiPromptSpark className="animate-charm-float-a block h-auto w-full" />
            </div>
          </>
        ) : null}
      </div>

      {/* Centered Header: "Selected Projects." + BrushUnderline + short italic subtitle */}
      <div
        ref={workHeaderRef}
        data-scene-layer="work-header"
        className={`pointer-events-auto relative z-20 text-center will-change-transform ${
          isStaticFallback
            ? "px-6"
            : "invisible mt-[72px] opacity-0 sm:mt-[76px] xl:mt-[80px]"
        }`}
      >
        <h2 className="relative inline-block text-[clamp(2.25rem,5.4vw,3.75rem)] leading-[0.98] font-extrabold italic tracking-[-0.04em] text-[#141414]">
          <span>Selected </span>
          <span className="relative inline-block">
            Projects.
            <BrushUnderline className="pointer-events-none absolute -bottom-3.5 left-[2%] h-4 w-[98%] sm:-bottom-4 sm:h-5" />
          </span>
        </h2>
        <p className="mt-4 text-[clamp(0.98rem,1.25vw,1.14rem)] font-medium italic text-[#2c2e29]/85">
          {PROJECTS_CONTENT.subtitle}
        </p>
      </div>

      {/* Desktop Left Flank: Quiet Editorial Manifesto & Disciplines */}
      {!isStaticFallback ? (
        <aside
          data-work-flank="left"
          aria-label="Engineering discipline summary"
          className="pointer-events-auto invisible absolute top-[54%] left-[4.2%] z-20 hidden w-[clamp(190px,17vw,245px)] -translate-y-1/2 flex-col opacity-0 lg:flex xl:left-[5.5%]"
        >
          <div className="mb-3 flex items-center gap-2.5 text-[10.5px] font-semibold tracking-[0.2em] text-[#2c4926]/80 uppercase">
            <span className="h-px w-5 bg-[#45983a]/70" aria-hidden="true" />
            <span>{PROJECTS_CONTENT.eyebrow}</span>
          </div>
          <p className="text-[0.92rem] leading-[1.6] text-[#222520]/85">
            {PROJECTS_CONTENT.manifesto}
          </p>
          <ul className="mt-4 border-t border-[#2c4926]/14">
            {PROJECTS_CONTENT.disciplines.map((d, i) => (
              <li
                key={d}
                className="flex items-center justify-between border-b border-[#2c4926]/12 py-2 text-[11.5px] font-semibold tracking-[0.06em] text-[#1c211a]/82"
              >
                <span>{d}</span>
                <span className="text-[10px] text-[#45983a]">0{i + 1}</span>
              </li>
            ))}
          </ul>
        </aside>
      ) : null}

      {/* Desktop Right Flank: Interactive Quick Project Index (synced with folders between hands) */}
      {!isStaticFallback ? (
        <aside
          data-work-flank="right"
          aria-label="Project directory"
          className="pointer-events-auto invisible absolute top-[54%] right-[4.2%] z-20 hidden w-[clamp(205px,18vw,260px)] -translate-y-1/2 flex-col opacity-0 lg:flex xl:right-[5.5%]"
        >
          <div className="mb-2.5 flex items-center justify-between text-[10.5px] font-semibold tracking-[0.2em] text-[#2c4926]/80 uppercase">
            <span>Directory</span>
            <span className="text-[#45983a]">Click to open</span>
          </div>
          <div className="border-t border-[#2c4926]/16">
            {PROJECTS_CONTENT.projects.map((p) => {
              const active = selectedId === p.id || hoveredId === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedId(p.id)}
                  onMouseEnter={() => setHoveredId(p.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className={`group flex w-full cursor-pointer items-center justify-between border-b border-[#2c4926]/12 py-2.5 text-left transition-colors ${
                    active ? "text-[#2c4926]" : "text-[#171916]"
                  }`}
                >
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-[10.5px] font-bold tracking-[0.12em] text-[#45983a]">
                      {p.index}
                    </span>
                    <div>
                      <div className="text-[13.5px] font-bold tracking-[-0.015em] transition-transform duration-200 group-hover:translate-x-0.5">
                        {p.name}
                      </div>
                      <div className="text-[10px] font-medium text-[#2c2e29]/68">
                        {p.category}
                      </div>
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`text-xs font-bold transition-transform duration-200 ${
                      active
                        ? "translate-x-0.5 -translate-y-0.5 text-[#45983a]"
                        : "text-[#141414]/45 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    }`}
                  >
                    ↗
                  </span>
                </button>
              );
            })}
          </div>
        </aside>
      ) : null}

      {/* Mobile / reduced-motion static mascot + centered sage circle + 2x2 folder fan */}
      {isStaticFallback ? (
        <div className="relative mt-6 flex w-full max-w-[440px] flex-col items-center px-4">
          <div className="relative flex w-full items-end justify-center">
            <div
              aria-hidden="true"
              className="absolute top-[52%] left-1/2 h-[265px] w-[265px] -translate-x-1/2 -translate-y-1/2 sm:h-[330px] sm:w-[330px]"
            >
              <SageCircleSurface uid="work-static" />
            </div>
            <div className="relative z-10 w-[min(94vw,385px)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-[1.5%] left-[18%] z-0 h-[5%] w-[64%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(20,22,18,0.18)_0%,rgba(20,22,18,0.05)_58%,rgba(20,22,18,0)_82%)] blur-[5px]"
              />
              <img
                src="/assets/scene-03/mascot-s3-wide.webp"
                alt="Illustration of Owais centered in his swivel chair widening his hands to present four project folders"
                width={1320}
                height={1280}
                loading="lazy"
                className="relative z-10 block h-auto w-full select-none object-contain"
              />
              {/* 4 Project Folders in compact 2x2 fan below chin & between widened hands on mobile */}
              <div
                data-scene-layer="work-folders"
                className="pointer-events-auto absolute top-[57%] left-[46.2%] z-30 grid -translate-x-1/2 -translate-y-1/2 grid-cols-2 gap-1.5"
              >
                {PROJECTS_CONTENT.projects.map((project) => (
                  <ProjectFolder
                    key={project.id}
                    project={project}
                    compact
                    isSelected={selectedId === project.id}
                    isHovered={hoveredId === project.id}
                    onHover={(h) => setHoveredId(h ? project.id : null)}
                    onSelect={() => setSelectedId(project.id)}
                  />
                ))}
              </div>
            </div>
          </div>

          <p className="mt-4 text-center text-[11px] font-semibold tracking-[0.16em] text-[#2c4926]/75 uppercase">
            Tap any folder to inspect & open repository
          </p>
        </div>
      ) : (
        /* Desktop: 4 interactive Project Folders fanned cleanly between widened hands */
        <div
          ref={workFoldersRef}
          data-scene-layer="work-folders"
          className="pointer-events-auto invisible absolute top-[55.5%] left-1/2 z-30 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center gap-2.5 opacity-0 xl:gap-3"
        >
          {/* Soft studio presentation aura linking left hand -> folders -> right hand */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-10 -inset-y-5 -z-10 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(244,249,235,0.72)_0%,rgba(190,226,166,0.24)_54%,rgba(190,226,166,0)_78%)] blur-md"
          />
          {PROJECTS_CONTENT.projects.map((project) => (
            <ProjectFolder
              key={project.id}
              project={project}
              isSelected={selectedId === project.id}
              isHovered={hoveredId === project.id}
              onHover={(h) => setHoveredId(h ? project.id : null)}
              onSelect={() => setSelectedId(project.id)}
            />
          ))}
        </div>
      )}

      {/* Animated Opened Folder Dossier Modal */}
      {selectedProject ? (
        <OpenedProjectDossier
          project={selectedProject}
          onClose={() => setSelectedId(null)}
          onSelectByIndex={stepProject}
        />
      ) : null}
    </section>
  );
}
