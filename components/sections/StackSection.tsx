"use client";

import Image from "next/image";
import { categories } from "@/lib/data";
import MotionReveal from "@/components/ui/MotionReveal";
import StackBackdropArt from "@/components/ui/StackBackdropArt";

type PanelTheme = {
  id: string;
  variant: "mobile" | "backend" | "web" | "devops";
  bg: string;
  titleColor: string;
  subColor: string;
  itemColor: string;
  dotColor: string;
  indexColor: string;
  footerLabel: string;
  subtitle: string;
  logos: { src: string; alt: string; invert?: boolean }[];
};

const PANEL_THEMES: Record<string, PanelTheme> = {
  Mobile: {
    id: "01",
    variant: "mobile",
    bg: "bg-[#faf9f6]",
    titleColor: "text-ink",
    subColor: "text-muted",
    itemColor: "text-ink/85 hover:text-accent",
    dotColor: "bg-accent",
    indexColor: "text-accent",
    footerLabel: "Mobile",
    subtitle: "Cross-platform Flutter & native Android (Kotlin, Compose) architecture.",
    logos: [
      { src: "/logos/flutter-nobg.png", alt: "Flutter" },
      { src: "/logos/kotlin-nobg.png", alt: "Kotlin" },
    ],
  },
  "Backend & Data": {
    id: "02",
    variant: "backend",
    bg: "bg-accent",
    titleColor: "text-white",
    subColor: "text-white/80",
    itemColor: "text-white/95 hover:text-white",
    dotColor: "bg-white",
    indexColor: "text-white/80",
    footerLabel: "Backend & Data",
    subtitle: "Production REST APIs, relational & NoSQL databases, JWT & RBAC.",
    logos: [{ src: "/logos/nestjs-nobg.png", alt: "NestJS", invert: true }],
  },
  "Web & Integrations": {
    id: "03",
    variant: "web",
    bg: "bg-[#efeee9]",
    titleColor: "text-ink",
    subColor: "text-muted",
    itemColor: "text-ink/85 hover:text-accent",
    dotColor: "bg-accent",
    indexColor: "text-accent",
    footerLabel: "Web & Realtime",
    subtitle: "Modern Next.js web apps, sockets, maps & payment gateways.",
    logos: [{ src: "/logos/nextjs-nobg.png", alt: "Next.js" }],
  },
  "Cloud & DevOps": {
    id: "04",
    variant: "devops",
    bg: "bg-[#0d0d0e]",
    titleColor: "text-white",
    subColor: "text-white/60",
    itemColor: "text-white/85 hover:text-white",
    dotColor: "bg-accent",
    indexColor: "text-white/55",
    footerLabel: "Cloud, CI/CD & Testing",
    subtitle: "AWS cloud infrastructure, Linux servers, automated OTA & integration testing.",
    logos: [
      { src: "/logos/aws-nobg.png", alt: "AWS", invert: true },
      { src: "/logos/github-nobg.png", alt: "GitHub", invert: true },
    ],
  },
};

export default function StackSection() {
  return (
    <section id="stack" className="relative z-10 border-b border-line scroll-mt-20">
      {/* Full-Bleed 4-Column Swiss Color-Block Tech Stack Showcase */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 w-full">
        {categories.map((cat, idx) => {
          const theme = PANEL_THEMES[cat.label] ?? PANEL_THEMES.Mobile;
          const count = String(cat.items.length).padStart(2, "0");

          return (
            <MotionReveal key={cat.label} delay={idx * 0.06} className="h-full">
              <article
                className={`group relative h-full min-h-0 sm:min-h-[480px] lg:min-h-[550px] ${theme.bg} px-5 sm:px-8 lg:px-9 py-8 sm:py-12 flex flex-col justify-between overflow-hidden`}
              >
                {/* Domain-Specific Architectural Engineering Backdrop */}
                <StackBackdropArt variant={theme.variant} />

                {/* ================= TOP CONTENT: Index + Logos + Title + Skills ================= */}
                <div className="relative z-10">
                  {/* Top Bar: Index paired cleanly with domain logos (keeps top-right artwork unobstructed) */}
                  <div className="flex items-center gap-3 mb-8">
                    <span
                      className={`font-mono text-[10px] font-semibold tracking-[0.2em] uppercase tabular ${theme.indexColor}`}
                    >
                      {idx === 0 ? "05 / SKILLS" : `${theme.id} / 04`}
                    </span>

                    <span
                      aria-hidden="true"
                      className={`w-3 h-px opacity-30 ${theme.dotColor}`}
                    />

                    <div className="flex items-center gap-2">
                      {theme.logos.map((logo) => (
                        <div key={logo.alt} className="relative w-4 h-4">
                          <Image
                            src={`${logo.src}?v=3`}
                            alt={logo.alt}
                            fill
                            unoptimized
                            sizes="16px"
                            className={`object-contain transition-transform duration-300 group-hover:scale-110 ${
                              logo.invert
                                ? "brightness-0 invert opacity-90"
                                : "opacity-90"
                            }`}
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Clean Bold Swiss Title + Tabular Count */}
                  <h3
                    className={`font-sans text-2xl sm:text-[27px] font-bold tracking-tight leading-[1.1] max-w-[195px] ${theme.titleColor}`}
                  >
                    {cat.label}
                  </h3>
                  <span
                    className={`block mt-1 font-sans text-xl sm:text-2xl font-bold tracking-tight tabular ${theme.titleColor}`}
                  >
                    {theme.id} — {count}
                  </span>

                  <p
                    className={`mt-4 text-xs sm:text-[13px] leading-[1.6] max-w-[225px] ${theme.subColor}`}
                  >
                    {theme.subtitle}
                  </p>

                  {/* Clean Vertical Easy-to-Read Skill List (2-col on mobile for compact scanning) */}
                  <ul className="mt-6 sm:mt-7 grid grid-cols-2 sm:block gap-x-4 gap-y-2 sm:space-y-2">
                    {cat.items.map((item) => (
                      <li
                        key={item}
                        className={`flex items-center gap-2.5 text-[13px] sm:text-sm font-medium transition-transform duration-150 hover:translate-x-1 cursor-default ${theme.itemColor}`}
                      >
                        <span
                          aria-hidden="true"
                          className={`w-1 h-1 rounded-full shrink-0 opacity-75 ${theme.dotColor}`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* ================= BOTTOM ANCHOR LABEL ================= */}
                <div className="relative z-10 mt-10 pt-4 flex items-center justify-between">
                  <span
                    className={`font-sans text-xs font-bold tracking-tight ${theme.titleColor}`}
                  >
                    {theme.footerLabel}
                  </span>
                  <span
                    className={`font-mono text-[9.5px] tracking-[0.18em] uppercase tabular ${theme.subColor}`}
                  >
                    {count} TOOLS
                  </span>
                </div>
              </article>
            </MotionReveal>
          );
        })}
      </div>

      {/* Subtle Editorial Manifesto Footer Bar */}
      <div className="bg-surface border-t border-line">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-14 py-8 sm:py-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <p className="font-display uppercase text-2xl sm:text-3xl text-ink leading-none tracking-[-0.01em]">
            CLEAN CODE. CLEAN ARCHITECTURE.{" "}
            <span className="text-accent">ALWAYS.</span>
          </p>
          <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-faint flex flex-wrap items-center gap-y-1">
            <span>MOBILE</span>
            <span className="text-accent/75 mx-2 font-bold">/</span>
            <span>BACKEND</span>
            <span className="text-accent/75 mx-2 font-bold">/</span>
            <span>WEB</span>
            <span className="text-accent/75 mx-2 font-bold">/</span>
            <span>CLOUD</span>
          </span>
        </div>
      </div>
    </section>
  );
}
