"use client";

import { useContactModal } from "@/components/sections/ContactModal";

export default function ContactCta() {
  const open = useContactModal();
  return (
    <button
      type="button"
      onClick={open}
      className="group inline-flex items-center gap-3 bg-ink hover:bg-accent text-surface font-mono text-[11px] font-semibold uppercase tracking-[0.2em] px-7 py-4 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
    >
      <span>Contact Me</span>
      <span className="text-accent group-hover:text-white transition-all duration-200 group-hover:translate-x-1">
        →
      </span>
    </button>
  );
}
