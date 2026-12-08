import GithubSection from "@/components/sections/GithubSection";
import ResumeLink from "@/components/sections/ResumeLink";
import MotionReveal from "@/components/ui/MotionReveal";
import ArchitectureStack3D from "@/components/ui/ArchitectureStack3D";

export default function AboutSection() {
  return (
    <section id="about" className="relative z-10 border-b border-line scroll-mt-20">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-14 pt-12 sm:pt-16 pb-16 sm:pb-24">
        {/* Seamless Connected Editorial Block — Zero Inner Divider Lines */}
        <MotionReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left (5 cols): Index + Title + Clean Actions */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono text-[11px] tracking-[0.18em] text-faint tabular">
                    02
                  </span>
                  <span className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-ink">
                    About
                  </span>
                </div>

                <h2 className="font-display uppercase text-ink text-4xl sm:text-5xl lg:text-6xl leading-[0.92] tracking-[-0.015em]">
                  MORE THAN CODE
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-7 pt-1">
                <ResumeLink variant="inline" label="Inspect Resume" />
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-muted hover:text-ink transition-colors"
                >
                  <span>Selected Projects</span>
                  <span className="transition-transform duration-200 group-hover:translate-x-1">
                    →
                  </span>
                </a>
              </div>

              {/* Clean 3D Isometric Clean Architecture Animation occupying the open space */}
              <ArchitectureStack3D />
            </div>

            {/* Right (7 cols): Bio + Side-by-Side Education & Recognition */}
            <div className="lg:col-span-7 flex flex-col gap-9">
              <p className="text-[15px] sm:text-lg lg:text-[19px] text-ink/85 leading-[1.68] font-normal">
                I&apos;m <strong className="font-semibold text-ink">John Dave B. Bañas</strong> — a
                Mobile &amp; Full-Stack Developer specializing in{" "}
                <strong className="font-semibold text-ink">
                  Flutter and native Android (Kotlin, Jetpack Compose)
                </strong>
                , building production apps with Clean Architecture, offline-first data layers,
                real-time features, and automated CI/CD pipelines. With full-stack expertise in{" "}
                <strong className="font-semibold text-ink">
                  NestJS, Node.js, PostgreSQL, React, and AWS
                </strong>
                , I take end-to-end ownership of features from API design to the mobile UI.
              </p>

              {/* Clean Side-by-Side Credentials — No Boxes, No Extra Lines */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-accent">
                      Education
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.14em] text-faint tabular">
                      Graduated June 2026
                    </span>
                  </div>
                  <h3 className="mt-2 font-sans text-base sm:text-lg font-semibold text-ink tracking-tight leading-snug">
                    BS Information Technology — Cum Laude
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    Bicol University College of Science, Legazpi City
                  </p>
                </div>

                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-accent">
                      Recognition
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.14em] text-faint tabular">
                      2026
                    </span>
                  </div>
                  <h3 className="mt-2 font-sans text-base sm:text-lg font-semibold text-ink tracking-tight leading-snug">
                    Grand Winner — Naga City Hackathon
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    1st Place — Social Services Challenge (MyNagAlaga)
                  </p>
                  <a
                    href="https://bicol-u.edu.ph/buenos-sweep-top-awards-at-1st-naga-city-mayoral-hackathon/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 mt-2 font-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-ink hover:text-accent transition-colors"
                  >
                    Bicol University Feature ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </MotionReveal>

        {/* Full-Width Seamless 52-Week GitHub Contribution Heatmap */}
        <MotionReveal delay={0.08} className="mt-10 sm:mt-11">
          <GithubSection />
        </MotionReveal>
      </div>
    </section>
  );
}
