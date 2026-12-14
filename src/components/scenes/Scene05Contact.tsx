"use client";

import React, { useState } from "react";
import { EXPERIENCE_CONTENT } from "@/data/experience";
import { BrushUnderline } from "./EditorialVectors";

interface Scene05ContactProps {
  contactWallRef?: React.RefObject<HTMLElement | null>;
}

export function Scene05Contact({ contactWallRef }: Scene05ContactProps) {
  const [copied, setCopied] = useState(false);
  const { contact } = EXPERIENCE_CONTENT;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
      return;
    } catch {
      try {
        const ta = document.createElement("textarea");
        ta.value = contact.email;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
        return;
      } catch {
        window.location.href = `mailto:${contact.email}`;
      }
    }
  };

  return (
    <footer
      id="contact"
      ref={contactWallRef}
      aria-label="Contact Owais"
      className="dark-glass-wall relative z-30 flex min-h-dvh w-full flex-col justify-between overflow-hidden text-[#f4edd8] lg:absolute lg:inset-0 lg:h-dvh lg:min-h-0"
    >
      {/* Top optical glass refraction & subtle frosted grain sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/[0.09] via-[#c4deb8]/[0.03] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-[12%] h-[46vh] w-[42vw] rounded-full bg-[radial-gradient(circle,rgba(104,168,90,0.12)_0%,rgba(104,168,90,0)_70%)] blur-3xl"
      />

      {/* Soft sage-forest studio aura behind the standing right-side mascot */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-6%] bottom-0 h-[74vh] w-[86vw] rounded-full bg-[radial-gradient(circle_at_55%_55%,rgba(130,190,118,0.22)_0%,rgba(69,152,58,0.09)_42%,rgba(10,15,11,0)_74%)] blur-2xl lg:right-[1%] lg:h-[82dvh] lg:w-[48vw]"
      />

      {/* Main full-viewport two-part layout */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-between px-6 pt-20 pb-0 sm:px-10 lg:flex-row lg:items-center lg:px-14 lg:pt-16">
        {/* Left side: Editorial Contact Content */}
        <div className="max-w-[580px] pb-4 lg:pb-10">
          <div
            data-contact-stagger
            className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-[#c4deb8]/22 bg-[#f4edd8]/[0.07] px-3.5 py-1.5 text-[11.5px] font-medium text-[#d9eccf] lg:mb-5"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[#68c759] shadow-[0_0_10px_rgba(104,199,89,0.85)]"
            />
            <span>{contact.availability}</span>
          </div>

          <p
            data-contact-stagger
            className="mb-2 text-[11px] font-semibold tracking-[0.22em] text-[#98c98a] uppercase"
          >
            05 — {contact.eyebrow}
          </p>

          <h2
            data-contact-stagger
            className="relative text-[clamp(2.55rem,5.4vw,4.55rem)] leading-[0.98] font-extrabold italic tracking-[-0.04em] text-[#f4edd8]"
          >
            <span className="relative inline-block">
              {contact.heading}
              <BrushUnderline
                className="pointer-events-none absolute -bottom-3.5 left-[1%] h-4 w-[98%] sm:-bottom-4 sm:h-5"
              />
            </span>
          </h2>

          <p
            data-contact-stagger
            className="mt-5 max-w-[46ch] text-[clamp(0.95rem,1.28vw,1.14rem)] leading-[1.64] text-[#f4edd8]/82 lg:mt-7 lg:leading-[1.68]"
          >
            {contact.note}
          </p>

          {/* Primary Actions */}
          <div
            data-contact-stagger
            className="mt-5 flex flex-wrap items-center gap-3 lg:mt-7"
          >
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#f4edd8] px-6 py-3 text-[13px] font-bold tracking-[0.01em] text-[#141414] shadow-[0_10px_28px_-8px_rgba(0,0,0,0.45)] transition-colors duration-200 hover:bg-[#c9e4b2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84ca74]"
            >
              <span>{contact.email}</span>
              <span aria-hidden="true">↗</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-live="polite"
              className="dark-glass-chip inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-3 text-[12.5px] font-semibold text-[#f4edd8]/90 transition-colors duration-200 hover:border-[#98c98a]/45 hover:bg-[#f4edd8]/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84ca74]"
            >
              <span>{copied ? "Copied to clipboard ✓" : "Copy email"}</span>
            </button>
          </div>

          {/* Structured Direct Details & Social Links */}
          <div
            data-contact-stagger
            className="mt-6 grid grid-cols-1 gap-4 border-t border-[#c4deb8]/15 pt-5 sm:grid-cols-2 lg:mt-8 lg:pt-6"
          >
            <div>
              <span className="block text-[10.5px] font-semibold tracking-[0.16em] text-[#98c98a]/80 uppercase">
                Based in
              </span>
              <span className="mt-1 block text-sm font-medium text-[#f4edd8]/88">
                {contact.location}
              </span>
            </div>

            <div>
              <span className="block text-[10.5px] font-semibold tracking-[0.16em] text-[#98c98a]/80 uppercase">
                Connect
              </span>
              <div className="mt-1.5 flex flex-wrap items-center gap-2.5">
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dark-glass-chip inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#f4edd8] transition-colors duration-200 hover:border-[#98c98a]/50 hover:bg-[#c9e4b2]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84ca74]"
                >
                  <span>GitHub</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dark-glass-chip inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#c9e4b2] transition-colors duration-200 hover:border-[#98c98a]/50 hover:bg-[#c9e4b2]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84ca74]"
                >
                  <span>LinkedIn</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>

          <p
            data-contact-stagger
            className="mt-5 text-[11.5px] tracking-[0.03em] text-[#f4edd8]/48 lg:mt-8"
          >
            © {new Date().getFullYear()} Mir Owaiseuddin Baseer · Crafted with precision & motion.
          </p>
        </div>

        {/* Right side: Standing original-mascot.webp */}
        <div
          data-contact-mascot
          className="relative flex w-full items-end justify-center self-end select-none lg:h-full lg:w-[44%] lg:justify-end"
        >
          <div className="relative flex items-end justify-center lg:pr-4">
            {/* Diffused elliptical ambient ground shadow (zero rectangular box edge) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2 left-1/2 h-10 w-[86%] -translate-x-1/2 rounded-full bg-[#040605]/70 blur-xl"
            />
            <img
              src="/assets/contact/original-mascot.webp"
              alt="Owais standing in monochrome manga illustration style on the Contact stage"
              width={570}
              height={1265}
              loading="lazy"
              className="relative z-10 block h-[clamp(290px,42dvh,410px)] w-auto [mask-image:linear-gradient(to_top,transparent_0%,black_6%,black_100%)] object-contain object-bottom lg:h-[clamp(500px,84dvh,780px)]"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
