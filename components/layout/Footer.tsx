import ResumeLink from "@/components/sections/ResumeLink";

export default function Footer() {
  return (
    <footer className="relative z-10 bg-surface-footer">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-6 sm:py-7 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Left: Brand mark */}
        <a
          href="#hero"
          className="font-display text-xl tracking-tight text-ink leading-none flex items-start gap-0.5 hover:text-accent transition-colors"
        >
          jDxve
          <span className="font-sans text-[9px] font-bold text-accent mt-0.5">®</span>
        </a>

        {/* Center: Editorial social links */}
        <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-7">
          <a
            href="https://github.com/jDxve"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[10px] tracking-[0.2em] uppercase text-muted hover:text-accent transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/jdv-bns"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[10px] tracking-[0.2em] uppercase text-muted hover:text-accent transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="mailto:johndavebanas03@gmail.com"
            className="font-mono text-[10px] tracking-[0.2em] uppercase text-muted hover:text-accent transition-colors"
          >
            Email
          </a>
          <ResumeLink variant="footer" label="Resume" />
        </div>

        {/* Right: Rule + copyright */}
        <div className="flex items-center gap-4">
          <span className="hidden md:block w-10 h-px bg-accent/60" aria-hidden="true" />
          <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-faint tabular">
            © 2026 jDxve — All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
