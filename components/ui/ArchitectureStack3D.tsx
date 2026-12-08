"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const LAYERS = [
  {
    id: "01",
    label: "CLIENT",
    tech: "FLUTTER / KOTLIN / NEXT.JS",
    baseY: -34,
    hoverY: -48,
    dark: true,
    delay: 0,
  },
  {
    id: "02",
    label: "API & LOGIC",
    tech: "NESTJS / CLEAN ARCH",
    baseY: 0,
    hoverY: 0,
    dark: false,
    delay: 0.25,
  },
  {
    id: "03",
    label: "DATA & CLOUD",
    tech: "AWS / POSTGRES / SQLITE",
    baseY: 34,
    hoverY: 48,
    dark: false,
    delay: 0.5,
  },
];

/**
 * Clean, box-free 3D isometric architecture stack visualization.
 * Gently levitates 3 architectural planes (Client -> API -> Cloud) with
 * animated crimson data-flow pulses. Hover expands the layers apart in 3D.
 */
export default function ArchitectureStack3D() {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative mt-2 h-[156px] w-full max-w-[400px] flex items-center select-none cursor-default"
      aria-label="Interactive 3D Clean Architecture stack visualization"
    >
      {/* Left: 3D Isometric Levitating Planes */}
      <div className="relative w-[124px] sm:w-[164px] h-[156px] flex items-center justify-center shrink-0 scale-[0.82] sm:scale-100 origin-left">
        {/* Soft floor shadow */}
        <motion.div
          animate={{
            scale: hovered ? 0.88 : [0.95, 1.03, 0.95],
            opacity: hovered ? 0.14 : [0.16, 0.22, 0.16],
          }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-2 w-28 h-7 rounded-full bg-ink blur-xl"
        />

        {/* Animated vertical data-sync axis & pulsing crimson packets */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-4 left-1/2 -translate-x-1/2 w-px bg-ink/15 z-0"
        >
          <motion.span
            animate={{ y: [0, 96, 0] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            className="block -ml-[2.5px] w-1.5 h-1.5 rounded-full bg-accent shadow-[0_0_8px_rgba(217,30,24,0.8)]"
          />
        </div>

        {/* 3 Stacked Isometric Planes (rendered bottom-to-top for proper painter order) */}
        {[...LAYERS].reverse().map((layer, revIdx) => {
          const zIdx = revIdx + 1;
          return (
            <motion.div
              key={layer.id}
              animate={{
                y: hovered
                  ? layer.hoverY
                  : [layer.baseY - 3, layer.baseY + 3, layer.baseY - 3],
              }}
              transition={
                hovered
                  ? { type: "spring", stiffness: 220, damping: 22 }
                  : {
                      duration: 4.2,
                      delay: layer.delay,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
              }
              style={{ zIndex: zIdx }}
              className="absolute flex items-center justify-center"
            >
              <div
                style={{
                  transform: "rotateX(58deg) rotateZ(-42deg)",
                }}
                className={`w-[90px] h-[90px] rounded-[7px] border transition-colors duration-300 relative overflow-hidden ${
                  layer.dark
                    ? "bg-[#141416] border-ink shadow-[0_14px_26px_rgba(17,17,17,0.22)]"
                    : "bg-surface/90 backdrop-blur-xs border-ink/30 shadow-[0_10px_22px_rgba(17,17,17,0.08)]"
                }`}
              >
                {/* Internal blueprint hairline grid on each plane */}
                <div
                  className="absolute inset-0 opacity-25"
                  style={{
                    backgroundImage: layer.dark
                      ? "linear-gradient(to right, rgba(255,255,255,0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.25) 1px, transparent 1px)"
                      : "linear-gradient(to right, rgba(17,17,17,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,17,17,0.22) 1px, transparent 1px)",
                    backgroundSize: "18px 18px",
                  }}
                />

                {/* Minimal architectural accent bar on each plane */}
                <div className="relative z-10 p-3 flex flex-col justify-between h-full">
                  <div className="flex items-center justify-between">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        layer.id === "01"
                          ? "bg-accent"
                          : layer.id === "02"
                            ? "bg-ink"
                            : "bg-ink/40"
                      }`}
                    />
                    <span
                      className={`font-mono text-[8px] font-bold ${
                        layer.dark ? "text-white/50" : "text-ink/45"
                      }`}
                    >
                      {layer.id}
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <span
                      className={`block h-[3px] w-12 rounded-full ${
                        layer.dark ? "bg-white/75" : "bg-ink/55"
                      }`}
                    />
                    <span
                      className={`block h-[3px] w-8 rounded-full ${
                        layer.dark ? "bg-accent" : "bg-ink/25"
                      }`}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Right: Clean Synchronized Layer Callouts */}
      <div className="flex flex-col justify-center gap-3.5 sm:gap-4 pl-2 sm:pl-5 min-w-0">
        {LAYERS.map((layer) => (
          <motion.div
            key={layer.id}
            animate={{ x: hovered ? 4 : 0 }}
            transition={{ duration: 0.25 }}
            className="flex items-start gap-2.5"
          >
            <span className="mt-1.5 w-3 h-px bg-ink/30 shrink-0" />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[9px] text-accent font-semibold tabular">
                  {layer.id}
                </span>
                <span className="font-mono text-[10px] font-bold tracking-[0.16em] uppercase text-ink">
                  {layer.label}
                </span>
              </div>
              <span className="block font-mono text-[9px] tracking-[0.12em] uppercase text-faint mt-0.5">
                {layer.tech}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
