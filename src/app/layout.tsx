import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Owais. — Developer",
  description:
    "Minimalist manga-inspired developer portfolio of Owais.",
};

export const viewport: Viewport = {
  themeColor: "#f4edd8",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakarta.variable}>
      <body className="font-sans antialiased bg-[#f4edd8] text-[#141414]">
        <div
          aria-hidden="true"
          className="warm-paper-bg pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          {/* Subtle fine tactile paper grain ("just a little, not much") */}
          <svg
            width="100%"
            height="100%"
            xmlns="http://www.w3.org/2000/svg"
            className="h-full w-full opacity-[0.065] mix-blend-multiply"
          >
            <filter id="warm-paper-grain">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.78"
                numOctaves="3"
                seed="7"
                stitchTiles="stitch"
              />
              <feColorMatrix type="saturate" values="0" />
              <feComponentTransfer>
                <feFuncR type="linear" slope="1.25" intercept="-0.12" />
                <feFuncG type="linear" slope="1.15" intercept="-0.14" />
                <feFuncB type="linear" slope="0.85" intercept="-0.16" />
              </feComponentTransfer>
            </filter>
            <rect width="100%" height="100%" filter="url(#warm-paper-grain)" />
          </svg>
        </div>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#2c4926] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:outline-none focus:ring-2 focus:ring-[#45983a]"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
