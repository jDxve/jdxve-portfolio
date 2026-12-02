"use client";

import { useState } from "react";
import ResumePreviewModal from "@/components/ui/ResumePreviewModal";

type ResumeLinkProps = {
  variant?: "inline" | "button" | "footer";
  label?: string;
};

/** Opens the resume preview modal (with download inside). */
export default function ResumeLink({
  variant = "inline",
  label,
}: ResumeLinkProps) {
  const [open, setOpen] = useState(false);

  if (variant === "button") {
    return (
      <>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          className="group inline-flex items-center gap-2.5 border border-ink/25 hover:border-ink bg-surface/60 hover:bg-ink hover:text-surface text-ink font-mono text-[11px] font-semibold tracking-[0.18em] uppercase px-5 py-3.5 transition-all duration-200 cursor-pointer"
        >
          {label ?? "View Resume"}
          <span className="text-xs transition-transform duration-200 group-hover:translate-x-0.5">
            ↗
          </span>
        </button>
        <ResumePreviewModal open={open} onClose={() => setOpen(false)} />
      </>
    );
  }

  if (variant === "footer") {
    return (
      <>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          className="font-mono text-[10px] tracking-[0.2em] uppercase text-muted hover:text-accent transition-colors cursor-pointer"
        >
          {label ?? "Resume"}
        </button>
        <ResumePreviewModal open={open} onClose={() => setOpen(false)} />
      </>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className="group inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-ink hover:text-accent transition-colors cursor-pointer"
      >
        <span>{label ?? "View Resume"}</span>
        <span className="transition-transform duration-200 group-hover:translate-x-1">
          →
        </span>
      </button>

      <ResumePreviewModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
