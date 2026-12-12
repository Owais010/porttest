"use client";

import { useState, useRef, useLayoutEffect, useCallback } from "react";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollToPlugin, useGSAP);

interface NavItem {
  id: string;
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "work", label: "Work", href: "#work" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("home");
  const navRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const hasPositionedRef = useRef(false);

  const syncIndicator = useCallback((id: string, animate: boolean) => {
    const activeEl = itemRefs.current[id];
    const indicatorEl = indicatorRef.current;
    if (!activeEl || !indicatorEl) return;

    const targetX = activeEl.offsetLeft;
    const targetW = activeEl.offsetWidth;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!animate || reducedMotion) {
      gsap.set(indicatorEl, { x: targetX, width: targetW, autoAlpha: 1 });
      return;
    }

    gsap.to(indicatorEl, {
      x: targetX,
      width: targetW,
      autoAlpha: 1,
      duration: 0.42,
      ease: "power3.out",
      overwrite: "auto",
    });
  }, []);

  useLayoutEffect(() => {
    syncIndicator(activeId, hasPositionedRef.current);
    hasPositionedRef.current = true;
  }, [activeId, syncIndicator]);

  useLayoutEffect(() => {
    const onResize = () => syncIndicator(activeId, false);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, [activeId, syncIndicator]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          navRef.current,
          { y: -10, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.55,
            ease: "power3.out",
          }
        );
      });
    },
    { scope: navRef }
  );

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: NavItem
  ) => {
    e.preventDefault();
    setActiveId(item.id);

    const target = document.querySelector(item.href);
    if (!target) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      target.scrollIntoView();
      return;
    }

    gsap.to(window, {
      duration: 0.75,
      scrollTo: { y: target, autoKill: true },
      ease: "power3.inOut",
    });
  };

  return (
    <header
      ref={navRef}
      className="pointer-events-none fixed top-4 right-0 left-0 z-40 flex justify-center px-4 sm:top-5"
    >
      <nav
        aria-label="Primary"
        className="liquid-glass-nav pointer-events-auto relative inline-flex items-center overflow-hidden rounded-full px-1.5 py-1.5 backdrop-blur-2xl backdrop-saturate-180 sm:px-2"
      >
        {/* Curved top glossy glass reflection band */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-2 top-[1px] h-[44%] rounded-full bg-gradient-to-b from-white/75 via-white/20 to-transparent"
        />
        {/* Subtle bottom caustics rim reflection */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-5 bottom-[1px] h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#cde2c2]/80 to-transparent"
        />

        <ul
          ref={listRef}
          className="relative flex items-center gap-0.5 sm:gap-1"
        >
          {/* Sliding glossy glass lens indicator */}
          <span
            ref={indicatorRef}
            aria-hidden="true"
            className="liquid-glass-lens pointer-events-none absolute top-0 bottom-0 left-0 rounded-full opacity-0 will-change-transform"
          >
            <span className="pointer-events-none absolute inset-x-1.5 top-[1px] h-[45%] rounded-full bg-gradient-to-b from-white/80 to-transparent" />
          </span>

          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id} className="relative z-10">
                <a
                  ref={(el) => {
                    itemRefs.current[item.id] = el;
                  }}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={(e) => handleNavClick(e, item)}
                  className={`inline-flex items-center rounded-full px-3.5 py-1.5 text-[0.8rem] font-medium tracking-[-0.01em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#45983a] sm:px-4 sm:text-[0.85rem] ${
                    isActive
                      ? "text-[#141414]"
                      : "text-[#262824]/75 hover:text-[#141414]"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
