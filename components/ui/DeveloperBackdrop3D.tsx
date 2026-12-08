"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, type MotionValue } from "framer-motion";
import { Files, Search, GitBranch, Play, Terminal, Blocks } from "lucide-react";

type DeveloperBackdrop3DProps = {
  parallaxX: MotionValue<number>;
  parallaxY: MotionValue<number>;
};

const CODE_LINES = [
  "// jDxve — mobile & full-stack developer",
  "import 'package:flutter/material.dart';",
  "import 'package:flutter_riverpod/flutter_riverpod.dart';",
  "import 'package:outbox/offline_mutation_queue.dart';",
  "import com.jdxve.domain.OfflineSyncEngine;",
  "import com.jdxve.data.SqliteRepository;",
  "",
  "class ProductionSystem extends CleanArchitecture {",
  "  final mobile  = ['Flutter', 'Kotlin', 'Compose', 'iOS'];",
  "  final web     = ['Next.js', 'React', 'TypeScript'];",
  "  final backend = ['NestJS', 'PostgreSQL', 'Drizzle ORM'];",
  "  final aiTools = ['Antigravity', 'Claude Code'];",
  "  final cloud   = AWS(ec2: true, s3: true, ses: true);",
  "",
  "  final OutboxQueue queue = OutboxQueue(",
  "    storage: SqliteStorage('local_mutations.db'),",
  "    backoff: ExponentialBackoff(maxRetries: 5),",
  "    idempotent: true,",
  "  );",
  "",
  "  Future<Deployment> buildAndShip() async {",
  "    await OfflineSyncEngine.initialize();",
  "    await queue.drainPendingTransactions();",
  "    final api = await NestServer.bootstrap(",
  "      auth: JwtRbacGuard(auditLogging: true),",
  "      realtime: SocketGateway(fcmEnabled: true),",
  "    );",
  "    return Deployment(",
  "      targets: ['iOS', 'Android', 'Windows', 'Web'],",
  "      ciCd: 'GitHub Actions -> OTA Release',",
  "      status: api.healthy ? 'PRODUCTION_READY' : 'RETRY',",
  "    ).release();",
  "  }",
  "}",
];

const FULL_TEXT = CODE_LINES.join("\n");

/** Clean transparent-surface syntax tinting in editorial ink & crimson */
function renderCodeLine(line: string) {
  if (line.trimStart().startsWith("//")) {
    return <span className="text-ink/35">{line}</span>;
  }
  const tokens = line.split(
    /(\b(?:import|class|extends|final|return|async|await|Future|true)\b|'[^']*')/g
  );
  return tokens.map((tok, i) => {
    if (
      [
        "import",
        "class",
        "extends",
        "final",
        "return",
        "async",
        "await",
        "Future",
        "true",
      ].includes(tok)
    ) {
      return (
        <span key={i} className="text-accent/85 font-semibold">
          {tok}
        </span>
      );
    }
    if (tok.startsWith("'") && tok.endsWith("'")) {
      return (
        <span key={i} className="text-ink/70 font-medium">
          {tok}
        </span>
      );
    }
    return (
      <span key={i} className="text-ink/50">
        {tok}
      </span>
    );
  });
}

type FloatingLogo = {
  name: string;
  src: string;
  pos: string;
  size: string;
  delay: number;
  floatY: [number, number, number];
  rotate: [number, number, number];
  duration: number;
};

const FLOATING_LOGOS: FloatingLogo[] = [
  // Left constellation (Mobile & Web/Backend) — cleanly framed outside portrait on mobile + desktop
  {
    name: "Flutter",
    src: "/logos/flutter-nobg.png",
    pos: "left-0 sm:left-1 md:left-0 lg:left-[-22px] bottom-[54%] md:bottom-[39%]",
    size: "w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 lg:w-10 lg:h-10",
    delay: 0.14,
    floatY: [0, -7, 0],
    rotate: [-2, 2, -2],
    duration: 4.8,
  },
  {
    name: "Kotlin",
    src: "/logos/kotlin-nobg.png",
    pos: "left-2 sm:left-4 md:left-11 lg:left-[36px] bottom-[37%] md:bottom-[27%]",
    size: "w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 lg:w-9 lg:h-9",
    delay: 0.22,
    floatY: [0, 6, 0],
    rotate: [2, -2, 2],
    duration: 5.4,
  },
  {
    name: "Next.js",
    src: "/logos/nextjs-nobg.png",
    pos: "left-0 sm:left-1 md:left-0 lg:left-[-16px] bottom-[20%] md:bottom-[14%]",
    size: "w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 lg:w-10 lg:h-10",
    delay: 0.28,
    floatY: [0, -6, 0],
    rotate: [-1.5, 1.5, -1.5],
    duration: 5.1,
  },
  {
    name: "NestJS",
    src: "/logos/nestjs-nobg.png",
    pos: "left-3 sm:left-5 md:left-12 lg:left-[38px] bottom-[4%] md:bottom-[4%]",
    size: "w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 lg:w-10 lg:h-10",
    delay: 0.34,
    floatY: [0, 5, 0],
    rotate: [1.5, -1.5, 1.5],
    duration: 4.7,
  },
  // Right constellation (AI Tools & Cloud/Git) — cleanly framed outside portrait on mobile + desktop
  {
    name: "Antigravity",
    src: "/logos/antigravity-nobg.png",
    pos: "right-1 sm:right-2 md:right-10 lg:right-[16px] bottom-[52%] md:bottom-[36%]",
    size: "w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 lg:w-10 lg:h-10",
    delay: 0.18,
    floatY: [0, -8, 0],
    rotate: [2, -2, 2],
    duration: 5.0,
  },
  {
    name: "Claude Code",
    src: "/logos/claude-code-nobg.png",
    pos: "right-2 sm:right-4 md:right-0 lg:-right-6 bottom-[36%] md:bottom-[23%]",
    size: "w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-11 lg:h-11",
    delay: 0.26,
    floatY: [0, 6, 0],
    rotate: [-2, 2, -2],
    duration: 5.5,
  },
  {
    name: "AWS",
    src: "/logos/aws-nobg.png",
    pos: "right-0 sm:right-1 md:right-10 lg:right-[18px] bottom-[19%] md:bottom-[12%]",
    size: "w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 lg:w-11 lg:h-11",
    delay: 0.32,
    floatY: [0, -5, 0],
    rotate: [1.2, -1.2, 1.2],
    duration: 4.9,
  },
  {
    name: "GitHub",
    src: "/logos/github-nobg.png",
    pos: "right-3 sm:right-5 md:right-0 lg:-right-5 bottom-[4%] md:bottom-[3%]",
    size: "w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 lg:w-10 lg:h-10",
    delay: 0.38,
    floatY: [0, 6, 0],
    rotate: [-1.5, 1.5, -1.5],
    duration: 5.3,
  },
];

/**
 * Clean Minimal Developer Backdrop:
 * - Transparent full-height live manual-coding background
 * - Floating vertical IDE toolbar
 * - 8 enhanced high-DPI official tech logos floating smoothly around the lower margins
 */
export default function DeveloperBackdrop3D({
  parallaxX,
  parallaxY,
}: DeveloperBackdrop3DProps) {
  const [charCount, setCharCount] = useState(740);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    let timeoutId: ReturnType<typeof setTimeout>;
    const intervalId = setInterval(() => {
      setCharCount((prev) => {
        if (prev >= FULL_TEXT.length) return prev;
        return prev + 1;
      });
    }, 32);

    const loopCheck = setInterval(() => {
      setCharCount((prev) => {
        if (prev >= FULL_TEXT.length) {
          timeoutId = setTimeout(() => setCharCount(420), 2200);
        }
        return prev;
      });
    }, 3000);

    return () => {
      clearInterval(intervalId);
      clearInterval(loopCheck);
      clearTimeout(timeoutId);
    };
  }, []);

  const visibleLines = FULL_TEXT.slice(0, charCount).split("\n");

  const ideIcons = [
    { Icon: Files, active: true },
    { Icon: Search, active: false },
    { Icon: GitBranch, active: false },
    { Icon: Play, active: false },
    { Icon: Terminal, active: false },
    { Icon: Blocks, active: false },
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-visible"
    >
      {/* 1. Full-Length Transparent Live-Coding Text (gracefully fades out toward the bottom) */}
      <motion.div
        style={{
          x: parallaxX,
          y: parallaxY,
          maskImage:
            "linear-gradient(to bottom, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.78) 36%, rgba(0,0,0,0.28) 66%, rgba(0,0,0,0.06) 86%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.78) 36%, rgba(0,0,0,0.28) 66%, rgba(0,0,0,0.06) 86%, transparent 100%)",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7 }}
        className="absolute left-0 right-0 md:-left-16 lg:-left-28 lg:-right-12 top-0 md:-top-2 bottom-0 font-mono text-[9.5px] sm:text-[11px] lg:text-[14px] leading-[1.66] overflow-hidden"
      >
        <div className="opacity-45 md:opacity-85">
          {visibleLines.map((line, idx) => {
            const isLast = idx === visibleLines.length - 1;
            return (
              <div key={idx} className="flex gap-3 sm:gap-4 whitespace-pre">
                <span className="w-5 text-right text-ink/25 select-none tabular shrink-0">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span>
                  {renderCodeLine(line)}
                  {isLast && (
                    <span className="inline-block w-[7px] h-[16px] ml-0.5 align-middle bg-accent animate-pulse" />
                  )}
                </span>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* 2. Floating Mini Developer IDE Activity Bar (Desktop/Tablet only — keeps mobile stage clean & unobstructed) */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: [0, -6, 0] }}
        transition={{
          opacity: { duration: 0.55, delay: 0.25 },
          y: { duration: 5.8, repeat: Infinity, ease: "easeInOut" },
        }}
        className="hidden md:flex flex-col items-center gap-1.5 absolute md:-left-28 lg:-left-40 top-[2%] lg:top-[4%] z-20 w-8 lg:w-9 py-2 lg:py-2.5 bg-[#161618] border border-white/10 shadow-[0_16px_32px_rgba(17,17,17,0.2)]"
      >
        <span className="w-3 h-[2px] bg-white/25 mb-1" />
        {ideIcons.map(({ Icon, active }, i) => (
          <span
            key={i}
            className={`relative grid place-items-center w-6 h-6 ${
              active ? "text-white" : "text-white/45"
            }`}
          >
            {active && (
              <span className="absolute -left-1.5 top-1 bottom-1 w-[2px] bg-accent" />
            )}
            <Icon size={13} strokeWidth={1.8} />
          </span>
        ))}
      </motion.div>

      {/* 3. Pure Background-Free Floating Official Tech Logos */}
      {FLOATING_LOGOS.map((logo) => (
        <motion.div
          key={logo.name}
          initial={{ opacity: 0, scale: 0.86 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: logo.floatY,
            rotate: logo.rotate,
          }}
          transition={{
            opacity: { duration: 0.45, delay: logo.delay },
            scale: { duration: 0.45, delay: logo.delay },
            y: {
              duration: logo.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: logo.delay,
            },
            rotate: {
              duration: logo.duration * 1.25,
              repeat: Infinity,
              ease: "easeInOut",
              delay: logo.delay,
            },
          }}
          className={`group/logo grid place-items-center absolute ${logo.pos} z-20 ${logo.size} pointer-events-auto cursor-default transition-transform duration-200 hover:scale-125`}
        >
          <div className="relative w-full h-full drop-shadow-[0_4px_8px_rgba(17,17,17,0.10)]">
            <Image
              src={`${logo.src}?v=3`}
              alt={logo.name}
              fill
              unoptimized
              sizes="48px"
              className="object-contain"
            />
          </div>

          {/* Clean minimal hover label */}
          <span className="pointer-events-none opacity-0 group-hover/logo:opacity-100 transition-opacity duration-150 absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap bg-ink text-white font-mono text-[9px] tracking-[0.12em] uppercase px-2 py-0.5 rounded-xs shadow-sm">
            {logo.name}
          </span>
        </motion.div>
      ))}
    </div>
  );
}
