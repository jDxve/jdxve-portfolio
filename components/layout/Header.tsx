"use client";

import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
  { num: "02", label: "About", href: "#about" },
  { num: "03", label: "Experience", href: "#experience" },
  { num: "04", label: "Projects", href: "#projects" },
  { num: "05", label: "Stack", href: "#stack" },
  { num: "06", label: "Contact", href: "#contact" },
];

export default function Header() {
  const [active, setActive] = useState("hero");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const ids = ["hero", ...navLinks.map((l) => l.href.slice(1))];
    const onScroll = () => {
      const y = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(Math.max(y / docHeight, 0), 1) : 0);
      setScrolled(y > 12);

      const threshold = window.innerHeight * 0.4;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= threshold) current = id;
      }
      const atBottom = y + window.innerHeight >= document.documentElement.scrollHeight - 4;
      if (atBottom) current = ids[ids.length - 1];
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 border-b ${
        scrolled
          ? "bg-surface/92 backdrop-blur-md border-line shadow-[0_6px_24px_rgba(17,17,17,0.04)]"
          : "bg-surface/80 backdrop-blur-sm border-line/80"
      }`}
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-14 h-16 sm:h-[72px] flex items-center justify-between gap-6">
        {/* Left: Brand Mark + Clean Slash Discipline Subtitle (No Dots) */}
        <div className="flex items-center gap-4 sm:gap-5 min-w-0">
          <a
            href="#hero"
            aria-label="jDxve Home"
            className="font-display text-2xl sm:text-[26px] tracking-tight text-ink leading-none flex items-start gap-0.5 hover:text-accent transition-colors shrink-0"
          >
            jDxve
            <span className="font-sans text-[10px] font-bold text-accent mt-0.5">
              ®
            </span>
          </a>

          <span
            className="hidden sm:block h-6 w-px bg-ink/15 shrink-0"
            aria-hidden="true"
          />

          <div className="hidden sm:flex flex-col font-mono text-[9px] leading-[1.4] tracking-[0.16em] uppercase">
            <span className="text-ink/80 font-semibold">SOFTWARE ENGINEER</span>
            <span className="text-faint flex items-center">
              <span>MOBILE</span>
              <span className="text-accent/75 mx-1.5 font-bold">/</span>
              <span>FULL-STACK</span>
              <span className="text-accent/75 mx-1.5 font-bold">/</span>
              <span>AWS</span>
            </span>
          </div>
        </div>

        {/* Center: Clean Open Indexed Navigation Links */}
        <nav
          className="hidden lg:flex items-center gap-7 xl:gap-8"
          aria-label="Primary"
        >
          {navLinks.map(({ num, label, href }) => {
            const isActive = active === href.slice(1);
            return (
              <a
                key={label}
                href={href}
                className={`group relative py-2 flex items-baseline gap-1.5 font-mono text-[10px] tracking-[0.18em] uppercase transition-colors ${
                  isActive
                    ? "text-ink font-semibold"
                    : "text-muted hover:text-ink"
                }`}
              >
                <span
                  className={`text-[9px] tabular transition-colors ${
                    isActive
                      ? "text-accent font-bold"
                      : "text-faint/80 group-hover:text-accent"
                  }`}
                >
                  {num}
                </span>
                <span>{label}</span>

                {/* Crisp bottom active / hover underline bar */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[2px] bg-accent transition-transform duration-200 origin-left ${
                    isActive
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Right: Clean Editorial CTA Button (replaces ambiguous black dot) */}
        <div className="hidden lg:flex items-center shrink-0">
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 bg-ink hover:bg-accent text-surface font-mono text-[10px] font-semibold tracking-[0.18em] uppercase px-4 py-2.5 transition-colors duration-200"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight
              size={13}
              strokeWidth={2.2}
              className="text-accent group-hover:text-white transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>

        {/* Mobile / Tablet Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          className="lg:hidden grid place-items-center w-9 h-9 border border-line text-ink hover:border-ink transition-colors cursor-pointer"
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Subtle Razor-Thin Crimson Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1.5px] bg-transparent overflow-hidden"
      >
        <div
          className="h-full w-full bg-accent origin-left transition-transform duration-75 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Mobile / Tablet Drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-line bg-surface px-5 sm:px-8 py-5 flex flex-col"
        >
          <div className="flex flex-col divide-y divide-line">
            {navLinks.map(({ num, label, href }) => {
              const isActive = active === href.slice(1);
              return (
                <a
                  key={label}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className={`py-3.5 flex items-center justify-between font-mono text-xs tracking-[0.2em] uppercase transition-colors ${
                    isActive ? "text-accent font-semibold" : "text-ink"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`text-[10px] tabular ${
                        isActive ? "text-accent font-bold" : "text-faint"
                      }`}
                    >
                      {num}
                    </span>
                    <span>{label}</span>
                  </span>
                  <ArrowUpRight
                    size={14}
                    className={isActive ? "text-accent" : "text-faint"}
                  />
                </a>
              );
            })}
          </div>

          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-5 w-full inline-flex items-center justify-center gap-2 bg-ink hover:bg-accent text-surface font-mono text-[11px] font-semibold tracking-[0.2em] uppercase py-3.5 transition-colors"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight size={14} className="text-accent" />
          </a>
        </nav>
      )}
    </header>
  );
}
