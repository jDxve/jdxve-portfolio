"use client";

import { useContactModal } from "@/components/sections/ContactModal";
import ContactIcon from "@/components/sections/ContactIcon";

type ContactLink = {
  label: string;
  href: string;
  tag: string;
  value: string;
};

const ROW_CLASS =
  "group flex flex-col justify-between gap-4 p-5 sm:p-6 text-left w-full hover:bg-raised/70 transition-colors cursor-pointer";

function RowInner({ link }: { link: ContactLink }) {
  return (
    <>
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.22em] text-faint">
          {link.tag}
        </span>
        <span className="text-muted group-hover:text-accent transition-colors">
          <ContactIcon label={link.label} />
        </span>
      </div>

      <div className="min-w-0">
        <div className="flex items-center justify-between gap-2">
          <span className="font-display text-xl text-ink uppercase tracking-tight group-hover:text-accent transition-colors">
            {link.label}
          </span>
          <span className="font-mono text-xs text-accent group-hover:translate-x-1 transition-transform">
            →
          </span>
        </div>
        <span className="block mt-1 font-mono text-[11px] text-muted truncate tabular">
          {link.value}
        </span>
      </div>
    </>
  );
}

export default function ContactRow({ link }: { link: ContactLink }) {
  const open = useContactModal();

  if (link.label === "Email") {
    return (
      <button type="button" onClick={open} className={ROW_CLASS}>
        <RowInner link={link} />
      </button>
    );
  }

  const external = link.href.startsWith("http");
  return (
    <a
      href={link.href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={ROW_CLASS}
    >
      <RowInner link={link} />
    </a>
  );
}
