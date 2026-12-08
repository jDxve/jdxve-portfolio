"use client";

import Image from "next/image";
import {
  ArrowUpRight,
  Lock,
  MonitorSmartphone,
  Database,
} from "lucide-react";
import { projects, experiences } from "@/lib/data";
import MotionReveal from "@/components/ui/MotionReveal";
import Tilt3DCard from "@/components/ui/Tilt3DCard";

type RoleImpactMeta = {
  num: string;
  badge: string;
  active: boolean;
  metrics: { value: string; label: string }[];
};

const ROLE_META: RoleImpactMeta[] = [
  {
    num: "01",
    badge: "CURRENT / REMOTE",
    active: true,
    metrics: [
      { value: "REMOTE", label: "Self-Employed" },
      { value: "AWS", label: "S3 / EC2 / SES" },
      { value: "US", label: "Social Platform" },
    ],
  },
  {
    num: "02",
    badge: "CONTRACT / ENTERPRISE",
    active: false,
    metrics: [
      { value: "WMS", label: "Android & Web" },
      { value: "OTA", label: "GitHub Actions" },
      { value: "SQLITE", label: "Offline-First" },
    ],
  },
  {
    num: "03",
    badge: "INTERNSHIP / BACKEND LEAD",
    active: false,
    metrics: [
      { value: "11", label: "Prod Modules" },
      { value: "3-DEV", label: "Code Reviews" },
      { value: "RBAC", label: "Jest & Supertest" },
    ],
  },
];

type PosterVariant = "ribbon" | "stamp" | "rings" | "matrix" | "circle";

const PROJ_VARIANTS: Record<string, { variant: PosterVariant; stamp: string }> = {
  "01": { variant: "ribbon", stamp: "POS" },
  "02": { variant: "stamp", stamp: "OSS" },
  "03": { variant: "circle", stamp: "1ST" },
  "04": { variant: "rings", stamp: "UAT" },
  "05": { variant: "matrix", stamp: "APP" },
};

function DotMatrix({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none grid grid-cols-5 gap-1.5 opacity-30 ${className}`}
    >
      {Array.from({ length: 20 }).map((_, i) => (
        <span key={i} className="w-[3px] h-[3px] rounded-full bg-ink/50" />
      ))}
    </div>
  );
}

function ConcentricRings({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <circle cx="60" cy="60" r="54" stroke="#D91E18" strokeWidth="1" opacity="0.5" />
      <circle cx="60" cy="60" r="42" stroke="#D91E18" strokeWidth="1" opacity="0.4" />
      <circle cx="60" cy="60" r="30" stroke="#D91E18" strokeWidth="1" opacity="0.35" />
      <circle cx="60" cy="60" r="18" stroke="#D91E18" strokeWidth="1" opacity="0.3" />
    </svg>
  );
}

function StampCircle({ text, className = "" }: { text: string; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none w-11 h-11 rounded-full border border-accent/65 flex items-center justify-center ${className}`}
    >
      <span className="font-mono text-[8px] font-bold tracking-[0.14em] uppercase text-accent">
        {text}
      </span>
    </div>
  );
}

export default function WorkSection() {
  return (
    <>
      {/* ==================== 03 WORK EXPERIENCE (Unified Open Swiss Editorial Index) ==================== */}
      <section
        id="experience"
        className="relative z-10 border-b border-line scroll-mt-20"
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-14 py-16 sm:py-24">
          {/* Top dot-leader line matching 04 Selected Projects */}
          <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4 mb-8 sm:mb-10">
            <div className="flex items-center gap-3 sm:gap-4">
              <span className="font-mono text-[11px] tracking-[0.18em] text-faint tabular">
                03
              </span>
              <span className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-ink">
                Work Experience
              </span>
            </div>
            <span
              aria-hidden="true"
              className="hidden sm:block flex-1 border-b border-dotted border-ink/30"
            />
            <span className="font-mono text-[10px] tracking-[0.16em] sm:tracking-[0.2em] uppercase text-faint tabular">
              2026 — PRESENT / 0{experiences.length} ROLES
            </span>
          </div>

          {/* Harmonized Display Header with Subtle Diagonal Hatch Accent */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-10 sm:mb-14">
            <h2 className="font-display uppercase text-ink text-4xl sm:text-5xl lg:text-6xl leading-[0.92] tracking-[-0.015em]">
              WORK EXPERIENCE
            </h2>

            <div className="flex items-center gap-5">
              <p className="text-xs sm:text-[13.5px] text-muted leading-relaxed max-w-sm">
                Production mobile apps, full-stack platforms, and AWS cloud
                systems shipped across freelance, contract, and enterprise
                teams.
              </p>
              <div
                aria-hidden="true"
                className="hidden sm:block w-16 h-11 shrink-0 opacity-45"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(-45deg, rgba(17,17,17,0.45) 0px, rgba(17,17,17,0.45) 1px, transparent 1px, transparent 7px)",
                }}
              />
            </div>
          </div>

          {/* High-Impact Swiss Editorial Experience Cards (Unified System, Built for Employer Scanning) */}
          <div className="space-y-6 sm:space-y-7">
            {experiences.map((exp, idx) => {
              const meta = ROLE_META[idx] ?? {
                num: `0${idx + 1}`,
                badge: "ROLE",
                active: false,
                metrics: [],
              };
              const isDark = meta.active;

              return (
                <MotionReveal
                  key={`${exp.company}-${exp.role}`}
                  delay={idx * 0.06}
                >
                  <article
                    className={`group relative overflow-hidden border transition-all duration-300 ${
                      isDark
                        ? "bg-[#0d0d0e] text-white border-black shadow-[0_20px_50px_rgba(17,17,17,0.16)]"
                        : "bg-[#faf9f6] text-ink border-black/[0.07] shadow-[0_14px_34px_rgba(17,17,17,0.06)] hover:shadow-[0_18px_42px_rgba(17,17,17,0.1)] hover:border-black/[0.14]"
                    }`}
                  >
                    {/* Crisp Top Crimson Accent Bar on Active Role / Hover Spine on Past Roles */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute top-0 left-0 bottom-0 w-1 transition-colors duration-300 ${
                        isDark
                          ? "bg-accent"
                          : "bg-ink/10 group-hover:bg-accent"
                      }`}
                    />

                    {/* Subtle Architectural Corner Index Watermark */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none select-none absolute -right-2 -bottom-6 sm:-right-3 sm:-bottom-8 font-display text-[100px] sm:text-[165px] leading-none tracking-[-0.04em] ${
                        isDark ? "text-white/[0.035]" : "text-ink/[0.03]"
                      }`}
                    >
                      {meta.num}
                    </span>

                    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12">
                      {/* LEFT COLUMN (5 cols): Role Authority, Company & Recruiter Proof Metrics */}
                      <div
                        className={`lg:col-span-5 p-5 sm:p-8 lg:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r ${
                          isDark ? "border-white/10" : "border-black/[0.07]"
                        }`}
                      >
                        <div>
                          {/* Top Meta: Index + Period + Active/Role Badge */}
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                            <span
                              className={`font-mono text-[10px] font-bold tracking-[0.18em] uppercase tabular ${
                                isDark ? "text-white/55" : "text-faint"
                              }`}
                            >
                              {meta.num} / {exp.period}
                            </span>

                            <span
                              className={`inline-flex items-center gap-1.5 font-mono text-[9.5px] font-bold tracking-[0.16em] uppercase px-2.5 py-1 ${
                                isDark
                                  ? "bg-accent text-white"
                                  : "bg-ink/[0.06] text-ink/80"
                              }`}
                            >
                              {isDark && (
                                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                              )}
                              {meta.badge}
                            </span>
                          </div>

                          {/* Bold High-Impact Company Headline */}
                          <h3
                            className={`font-sans text-xl sm:text-2xl font-extrabold uppercase tracking-[0.02em] leading-[1.15] transition-colors ${
                              isDark
                                ? "text-white"
                                : "text-ink group-hover:text-accent"
                            }`}
                          >
                            {exp.company.toUpperCase()}
                          </h3>

                          <p
                            className={`mt-2 text-sm sm:text-[15px] font-medium ${
                              isDark ? "text-white/75" : "text-muted"
                            }`}
                          >
                            {exp.role}
                          </p>

                          {/* Scannable 3-Column Employer Proof Metrics Strip */}
                          {meta.metrics.length > 0 && (
                            <div
                              className={`mt-6 grid grid-cols-3 divide-x border-y py-4 ${
                                isDark
                                  ? "divide-white/10 border-white/10"
                                  : "divide-black/[0.08] border-black/[0.08]"
                              }`}
                            >
                              {meta.metrics.map((m, mIdx) => (
                                <div
                                  key={m.label}
                                  className={mIdx === 0 ? "pr-2 sm:pr-3" : "px-2 sm:px-3"}
                                >
                                  <span
                                    className={`block font-display text-lg sm:text-2xl md:text-[28px] leading-none tracking-[-0.01em] tabular ${
                                      mIdx === 0
                                        ? "text-accent"
                                        : isDark
                                          ? "text-white"
                                          : "text-ink"
                                    }`}
                                  >
                                    {m.value}
                                  </span>
                                  <span
                                    className={`mt-1.5 block font-mono text-[8.5px] sm:text-[9px] uppercase tracking-[0.1em] sm:tracking-[0.12em] leading-tight ${
                                      isDark ? "text-white/50" : "text-faint"
                                    }`}
                                  >
                                    {m.label}
                                  </span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Clean Tech Stack Footer (Slash-Separated) */}
                        <div className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[9.5px] uppercase tracking-[0.09em]">
                          {exp.tags.map((tag, tIdx) => (
                            <span key={tag}>
                              {tIdx > 0 && (
                                <span
                                  aria-hidden="true"
                                  className={`mr-2 ${
                                    isDark ? "text-accent/80" : "text-accent/65"
                                  }`}
                                >
                                  /
                                </span>
                              )}
                              <span
                                className={
                                  isDark ? "text-white/75" : "text-ink/75"
                                }
                              >
                                {tag}
                              </span>
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* RIGHT COLUMN (7 cols): Crisp Scannable Impact Deliverables */}
                      <div className="lg:col-span-7 p-5 sm:p-8 lg:p-10 flex flex-col justify-center">
                        <span
                          className={`font-mono text-[9.5px] font-semibold tracking-[0.2em] uppercase mb-5 ${
                            isDark ? "text-white/45" : "text-faint"
                          }`}
                        >
                          Key Impact &amp; Deliverables
                        </span>

                        <div
                          className={`grid grid-cols-1 gap-x-8 gap-y-6 ${
                            exp.bullets.length >= 4 ? "sm:grid-cols-2" : ""
                          }`}
                        >
                          {exp.bullets.map((b, j) => (
                            <div key={j} className="min-w-0">
                              <h4
                                className={`font-sans text-sm sm:text-[15px] font-bold tracking-tight mb-1.5 flex items-baseline gap-2 ${
                                  isDark ? "text-white" : "text-ink"
                                }`}
                              >
                                <span
                                  aria-hidden="true"
                                  className="font-mono text-accent font-bold shrink-0"
                                >
                                  +
                                </span>
                                <span>{b.lead}</span>
                              </h4>
                              <p
                                className={`pl-4 text-xs sm:text-[13.5px] leading-[1.72] ${
                                  isDark ? "text-white/72" : "text-muted"
                                }`}
                              >
                                {b.text}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== 04 SELECTED PROJECTS (3×2 Editorial Poster Grid — Matching Tech Stack) ==================== */}
      <section
        id="projects"
        className="relative z-10 border-b border-line scroll-mt-20"
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-14 py-16 sm:py-24">
          {/* Top dot-leader header line matching 05 Technical Stack */}
          <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4 mb-8 sm:mb-12">
            <div className="flex items-center gap-3 sm:gap-4">
              <span className="font-mono text-[11px] tracking-[0.18em] text-faint tabular">
                04
              </span>
              <span className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-ink">
                Selected Projects
              </span>
            </div>
            <span
              aria-hidden="true"
              className="hidden sm:block flex-1 border-b border-dotted border-ink/30"
            />
            <span className="font-mono text-[10px] tracking-[0.16em] sm:tracking-[0.2em] uppercase text-faint tabular">
              0{projects.length} FEATURED BUILDS
            </span>
          </div>

          {/* Symmetric 3×2 Editorial Poster Grid: Title Cell + All 5 Projects */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {/* CELL 1: Editorial Title Block (mirroring VOL. 05 in Technical Stack) */}
            <MotionReveal className="flex flex-col items-center justify-center text-center py-10 px-6">
              <span className="font-mono text-[11px] tracking-[0.32em] uppercase text-faint mb-5">
                VOL. 04
              </span>
              <h2 className="font-display uppercase text-4xl sm:text-5xl leading-[1.06] tracking-[0.06em]">
                <span className="block text-accent">SELECTED</span>
                <span className="block text-ink/75">PROJECT</span>
                <span className="block text-accent">ARCHIVE</span>
              </h2>
              <p className="mt-5 max-w-[240px] text-xs text-muted leading-relaxed">
                Production mobile apps, open-source Flutter packages, and commercial systems.
              </p>
              <a
                href="https://github.com/jDxve"
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-6 inline-flex items-center gap-2 font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-ink hover:text-accent transition-colors"
              >
                <span>View All On GitHub</span>
                <span className="transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </a>
            </MotionReveal>

            {/* CELLS 2–6: All 5 Project Poster Cards */}
            {projects.map((project, idx) => {
              const cfg = PROJ_VARIANTS[project.id] ?? {
                variant: "ribbon" as PosterVariant,
                stamp: `0${idx + 1}`,
              };

              return (
                <MotionReveal key={project.id} delay={idx * 0.05} className="h-full">
                  <Tilt3DCard maxTilt={3.5} className="group h-full">
                    <article className="relative h-full min-h-[300px] sm:min-h-[340px] bg-[#faf9f6] border border-black/[0.06] p-5 sm:p-7 flex flex-col justify-between overflow-hidden shadow-[0_14px_34px_rgba(17,17,17,0.07)] transition-shadow duration-300 group-hover:shadow-[0_20px_44px_rgba(17,17,17,0.11)]">
                      {/* Matching Swiss-poster crimson graphic motifs */}
                      {cfg.variant === "ribbon" && (
                        <>
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute top-0 right-7 w-7 h-16 bg-accent/90"
                          />
                          <DotMatrix className="absolute bottom-14 right-5" />
                        </>
                      )}

                      {cfg.variant === "stamp" && (
                        <>
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute top-6 left-0 w-2 h-14 bg-accent"
                          />
                          <StampCircle
                            text={cfg.stamp}
                            className="absolute top-5 right-5"
                          />
                        </>
                      )}

                      {cfg.variant === "circle" && (
                        <>
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -top-10 -right-10 w-28 h-28 rounded-full bg-accent/90"
                          />
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute bottom-14 right-6 font-mono text-xs font-bold text-accent"
                          >
                            ×
                          </span>
                        </>
                      )}

                      {cfg.variant === "rings" && (
                        <>
                          <ConcentricRings className="absolute -top-6 -right-6 w-28 h-28" />
                          <DotMatrix className="absolute bottom-14 right-5" />
                        </>
                      )}

                      {cfg.variant === "matrix" && (
                        <>
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute top-5 right-6 w-12 h-1.5 bg-accent"
                          />
                          <DotMatrix className="absolute top-10 right-5" />
                        </>
                      )}

                      {/* Top Content */}
                      <div className="relative z-10">
                        {/* Container-free Logo / Minimal Icon + Index & Year */}
                        <div className="flex items-center gap-3 mb-5">
                          <div className="relative w-9 h-9 flex items-center justify-center shrink-0">
                            {project.logo ? (
                              <Image
                                src={project.logo}
                                alt={project.title}
                                fill
                                sizes="36px"
                                className="object-contain"
                              />
                            ) : project.id === "01" ? (
                              <MonitorSmartphone
                                size={22}
                                strokeWidth={1.7}
                                className="text-ink"
                              />
                            ) : (
                              <Database
                                size={21}
                                strokeWidth={1.7}
                                className="text-ink"
                              />
                            )}
                          </div>

                          <div className="font-mono text-[9.5px] leading-tight tracking-[0.16em] uppercase text-faint tabular">
                            <span className="block">0{idx + 1} / 0{projects.length}</span>
                            <span className="block text-ink/70 mt-0.5">{project.year}</span>
                          </div>
                        </div>

                        {/* Award / Status Micro Tag */}
                        {project.award && (
                          <div className="mb-2">
                            <span className="inline-block font-mono text-[9px] font-bold tracking-[0.16em] uppercase text-ink bg-ink/8 px-2 py-0.5">
                              1ST PLACE HACKATHON
                            </span>
                          </div>
                        )}

                        {/* Bold Spaced Crimson Editorial Title (Matching Tech Stack Cards) */}
                        {project.repo ? (
                          <a
                            href={project.repo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block w-fit"
                          >
                            <h3 className="font-sans text-lg sm:text-[19px] font-extrabold uppercase tracking-[0.06em] text-accent leading-snug hover:underline underline-offset-4">
                              {project.title}
                            </h3>
                          </a>
                        ) : (
                          <h3 className="font-sans text-lg sm:text-[19px] font-extrabold uppercase tracking-[0.06em] text-accent leading-snug">
                            {project.title}
                          </h3>
                        )}

                        <p className="mt-1 text-xs font-semibold text-ink/80">
                          {project.subtitle}
                        </p>

                        {/* Clean Readable Project Summary */}
                        <div className="mt-3.5 space-y-2 text-xs sm:text-[13px] leading-[1.65] text-muted">
                          {project.bullets.map((b, j) => (
                            <p key={j}>{b}</p>
                          ))}
                        </div>

                        {/* Clean Slash-Separated Tech Stack */}
                        <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[9.5px] uppercase tracking-[0.08em] text-faint">
                          {project.tags.slice(0, 5).map((tag, tIdx) => (
                            <span key={tag}>
                              {tIdx > 0 && (
                                <span aria-hidden="true" className="mr-2 text-accent/65">
                                  /
                                </span>
                              )}
                              <span className="text-ink/75">{tag}</span>
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Clean Poster Footer with Clear Tap Actions */}
                      <div className="relative z-10 mt-6 pt-3.5 border-t border-line/60 flex items-center justify-between gap-2 font-mono text-[9.5px] tracking-[0.16em] uppercase">
                        <span className="text-faint truncate">{project.role}</span>

                        <div className="flex items-center gap-3 shrink-0">
                          {project.article && (
                            <a
                              href={project.article}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-accent font-bold hover:underline underline-offset-2"
                            >
                              Press ↗
                            </a>
                          )}
                          {project.repo ? (
                            <a
                              href={project.repo}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-ink font-bold hover:text-accent transition-colors"
                            >
                              <span>GitHub</span>
                              <ArrowUpRight size={13} strokeWidth={2.2} />
                            </a>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-faint">
                              <Lock size={11} strokeWidth={2} />
                              Private
                            </span>
                          )}
                        </div>
                      </div>
                    </article>
                  </Tilt3DCard>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
