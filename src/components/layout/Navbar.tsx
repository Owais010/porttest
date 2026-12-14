"use client";

import { useState, useRef, useLayoutEffect, useCallback, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, useGSAP);

interface NavItem {
  id: string;
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "work", label: "Work", href: "#work" },
  { id: "experience", label: "Experience", href: "#experience" },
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

    const liEl = activeEl.parentElement as HTMLElement | null;
    const targetX = liEl ? liEl.offsetLeft : activeEl.offsetLeft;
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

  // Keep active indicator synced with ScrollStage section progress (and static fallback on mobile/reduced-motion)
  useEffect(() => {
    const onSectionChange = (e: Event) => {
      const custom = e as CustomEvent<{ section?: string }>;
      if (custom.detail?.section) {
        setActiveId(custom.detail.section);
      }
    };
    window.addEventListener("portfolio:section-change", onSectionChange);

    const staticAbout = document.querySelector("#about-static");
    const staticWork = document.querySelector("#work-static");
    const expSection = document.querySelector("#experience");
    const contactSection = document.querySelector("#contact");
    let observer: IntersectionObserver | null = null;
    if (
      (staticAbout || staticWork) &&
      getComputedStyle((staticAbout ?? staticWork)!.parentElement ?? (staticAbout ?? staticWork)!).display !== "none"
    ) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            if (entry.target.id === "contact") {
              setActiveId("contact");
            } else if (entry.target.id === "experience") {
              setActiveId("experience");
            } else if (entry.target.id === "work-static") {
              setActiveId("work");
            } else if (entry.target.id === "about-static") {
              setActiveId("about");
            }
          }
          if (window.scrollY < 160) {
            setActiveId("home");
          }
        },
        { threshold: 0.25 }
      );
      if (staticAbout) observer.observe(staticAbout);
      if (staticWork) observer.observe(staticWork);
      if (expSection) observer.observe(expSection);
      if (contactSection) observer.observe(contactSection);
    }

    return () => {
      window.removeEventListener("portfolio:section-change", onSectionChange);
      observer?.disconnect();
    };
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const delay = window.scrollY <= 12 ? 0.25 : 0;
        gsap.fromTo(
          navRef.current,
          { y: -12, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.75,
            delay,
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

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const trigger =
      ScrollTrigger.getById("scene-narrative") ??
      ScrollTrigger.getById("scene-01-to-02");

    if (item.id === "home") {
      if (prefersReducedMotion) {
        window.scrollTo(0, 0);
        return;
      }
      gsap.to(window, {
        duration: 0.9,
        scrollTo: { y: 0, autoKill: true },
        ease: "power3.inOut",
      });
      return;
    }

    if (item.id === "about") {
      if (trigger) {
        const aboutY = trigger.start + (trigger.end - trigger.start) * 0.5;
        if (prefersReducedMotion) {
          window.scrollTo(0, aboutY);
          return;
        }
        gsap.to(window, {
          duration: 1.05,
          scrollTo: { y: aboutY, autoKill: true },
          ease: "power3.inOut",
        });
        return;
      }
      const mobileAbout = document.querySelector("#about-static");
      if (mobileAbout) {
        if (prefersReducedMotion) {
          mobileAbout.scrollIntoView();
          return;
        }
        gsap.to(window, {
          duration: 0.75,
          scrollTo: { y: mobileAbout, autoKill: true },
          ease: "power3.inOut",
        });
      }
      return;
    }

    if (item.id === "work") {
      if (trigger) {
        if (prefersReducedMotion) {
          window.scrollTo(0, trigger.end);
          return;
        }
        gsap.to(window, {
          duration: 1.15,
          scrollTo: { y: trigger.end, autoKill: true },
          ease: "power3.inOut",
        });
        return;
      }
      const mobileWork = document.querySelector("#work-static");
      if (mobileWork) {
        if (prefersReducedMotion) {
          mobileWork.scrollIntoView();
          return;
        }
        gsap.to(window, {
          duration: 0.75,
          scrollTo: { y: mobileWork, autoKill: true },
          ease: "power3.inOut",
        });
      }
      return;
    }

    if (item.id === "contact") {
      const contactTrigger = ScrollTrigger.getById("contact-wall");
      if (contactTrigger) {
        if (prefersReducedMotion) {
          window.scrollTo(0, contactTrigger.end);
          return;
        }
        gsap.to(window, {
          duration: 1.05,
          scrollTo: { y: contactTrigger.end, autoKill: true },
          ease: "power3.inOut",
        });
        return;
      }
    }

    const target = document.querySelector(item.href);
    if (!target) return;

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
      className="pointer-events-none fixed top-4 right-0 left-0 z-40 flex justify-center px-4 motion-safe:opacity-0 sm:top-5"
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
                  className={`inline-flex items-center rounded-full px-2.5 py-1.5 text-[0.75rem] font-medium tracking-[-0.01em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#45983a] sm:px-3.5 sm:text-[0.83rem] ${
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
