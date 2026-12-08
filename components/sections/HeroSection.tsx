"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import ResumeLink from "@/components/sections/ResumeLink";
import DeveloperBackdrop3D from "@/components/ui/DeveloperBackdrop3D";
import ScriptTypewriter from "@/components/ui/ScriptTypewriter";

export default function HeroSection() {
  const stageRef = useRef<HTMLElement | null>(null);

  // Smooth, clean 3D pointer parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 110, damping: 24, mass: 0.6 });
  const smoothY = useSpring(mouseY, { stiffness: 110, damping: 24, mass: 0.6 });

  const bgX = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const bgY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);
  const portraitX = useTransform(smoothX, [-0.5, 0.5], [12, -12]);
  const portraitRotateY = useTransform(smoothX, [-0.5, 0.5], [-3.5, 3.5]);
  const portraitRotateX = useTransform(smoothY, [-0.5, 0.5], [2.5, -2.5]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="hero"
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative z-10 bg-surface border-b border-line md:border-b-0 overflow-hidden"
    >
      <div className="relative max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-14 min-h-[540px] lg:h-[630px] flex flex-col justify-between pt-8 sm:pt-10 pb-0 md:pb-12 lg:pb-14">
        {/* ================= RIGHT DEVELOPER 3D STAGE & PORTRAIT ================= */}
        <div className="hidden md:flex absolute right-[2%] lg:right-[4%] bottom-0 top-[1%] w-[450px] lg:w-[550px] items-end justify-center z-10 perspective-stage">
          {/* Clean Animated Developer Backdrop (Transparent Live Code + Minimal Tech Icons) */}
          <DeveloperBackdrop3D parallaxX={bgX} parallaxY={bgY} />

          {/* Handwritten Editorial Script Typing Accent positioned in the open right space */}
          <motion.div
            initial={{ opacity: 0, rotate: -10, scale: 0.92 }}
            animate={{ opacity: 1, rotate: -6, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="pointer-events-none select-none absolute top-[24%] -right-6 lg:-right-10 z-20"
          >
            <ScriptTypewriter />
          </motion.div>

          {/* Larger, Commanding Studio Portrait Cutout */}
          <motion.div
            style={{
              x: portraitX,
              rotateX: portraitRotateX,
              rotateY: portraitRotateY,
              transformStyle: "preserve-3d",
            }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.75,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 w-[420px] lg:w-[515px] h-[99%]"
          >
            <Image
              src="/hero-portrait-v2.png"
              alt="John Dave B. Bañas — Mobile & Full-Stack Engineer"
              fill
              priority
              sizes="(max-width: 1024px) 420px, 515px"
              className="object-contain object-bottom drop-shadow-[0_20px_36px_rgba(17,17,17,0.2)]"
            />
          </motion.div>
        </div>

        {/* ================= LEFT FOREGROUND LAYER ================= */}
        {/* Top Index & Availability Line */}
        <div className="relative z-20 flex flex-wrap items-center gap-2.5 sm:gap-4 mb-4 sm:mb-6">
          <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-ink tabular">
            01 / 06
          </span>
          <span className="w-8 sm:w-16 h-px bg-ink/40" aria-hidden="true" />
          <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.15em] sm:tracking-[0.18em] uppercase text-muted">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            Available for Work &amp; Freelance
          </span>
        </div>

        {/* Main Editorial Headline + Concise Subcopy + Stack Row + CTA */}
        <div className="relative z-20 my-auto py-4 lg:py-0 max-w-[640px]">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-4 sm:mb-5 font-sans text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase text-ink/70"
          >
            John Dave B. Bañas
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="font-display uppercase text-ink leading-[0.93] tracking-[-0.015em] text-[clamp(2.5rem,11.5vw,5.9rem)] sm:text-[clamp(3.2rem,6.8vw,5.9rem)] select-none"
          >
            <span className="block">MOBILE &amp;</span>
            <span className="block">FULL-STACK</span>
            <span className="block">DEVELOPER</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-4 sm:mt-5 max-w-[490px] text-sm sm:text-[15px] leading-[1.72] text-muted"
          >
            Mobile Developer specializing in Flutter and native Android (Kotlin,
            Jetpack Compose), building production apps with Clean Architecture,
            offline-first data layers, and real-time features — backed by
            NestJS, PostgreSQL, React, and AWS.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-7 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 bg-accent hover:bg-accent-hover text-white font-mono text-[10px] font-semibold tracking-[0.2em] uppercase px-6 py-3.5 transition-all duration-200 hover:-translate-y-0.5 shadow-sm"
            >
              Hire Me
              <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </a>

            <ResumeLink variant="button" label="View Resume" />
          </motion.div>
        </div>

        {/* Mobile-only animated portrait stage — cleanly grounded at the bottom edge */}
        <div className="md:hidden relative z-10 mt-8 mx-auto w-full max-w-[350px] sm:max-w-[390px] h-[330px] sm:h-[370px] flex items-end justify-center overflow-visible">
          <DeveloperBackdrop3D parallaxX={bgX} parallaxY={bgY} />

          {/* Handwritten typing accent positioned cleanly in upper-right open space */}
          <motion.div
            initial={{ opacity: 0, rotate: -6 }}
            animate={{ opacity: 1, rotate: -5 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="pointer-events-none select-none absolute top-3 right-0 z-20 scale-[0.7] sm:scale-[0.78] origin-top-right bg-surface/65 backdrop-blur-[2px] px-1.5 py-0.5 rounded-sm"
          >
            <ScriptTypewriter />
          </motion.div>

          <div className="relative z-10 w-[215px] sm:w-[245px] h-[295px] sm:h-[335px]">
            <Image
              src="/hero-portrait-v2.png"
              alt="John Dave B. Bañas — Mobile & Full-Stack Developer"
              fill
              priority
              sizes="(max-width: 640px) 215px, 245px"
              className="object-contain object-bottom drop-shadow-[0_16px_28px_rgba(17,17,17,0.18)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
