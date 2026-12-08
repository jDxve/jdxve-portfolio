import Image from "next/image";
import { contactLinks } from "@/lib/data";
import ContactModalProvider from "@/components/sections/ContactModal";
import ContactCta from "@/components/sections/ContactCta";
import ContactRow from "@/components/sections/ContactRow";
import MotionReveal from "@/components/ui/MotionReveal";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative z-10 border-b border-line scroll-mt-20 overflow-hidden bg-surface"
    >
      <ContactModalProvider>
        {/* Main Editorial CTA Banner — Left Typography + Full Uncropped Monochrome Desk Setup */}
        <div className="relative max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 pt-14 sm:pt-20 pb-14 sm:pb-20">
          {/* Section Index */}
          <div className="flex items-center gap-3 mb-8">
            <span className="font-mono text-[11px] font-bold tracking-[0.18em] text-accent tabular">
              06
            </span>
            <span className="font-mono text-xs font-semibold tracking-[0.22em] uppercase text-ink">
              Contact
            </span>
            <span className="w-12 h-px bg-accent/60" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
            {/* LEFT (5 cols): Editorial CTA */}
            <MotionReveal className="lg:col-span-5">
              <div className="flex items-start gap-4 sm:gap-5">
                <h2 className="font-display uppercase text-ink leading-[0.9] tracking-[-0.02em] text-[clamp(2.6rem,11.5vw,6.2rem)] sm:text-[clamp(3.2rem,7.2vw,6.2rem)]">
                  LET&apos;S
                  <br />
                  BUILD
                  <br />
                  <span className="text-accent">TOGETHER</span>
                </h2>

                {/* Expressive hand-drawn curved arrow pointing toward the workstation */}
                <svg
                  viewBox="0 0 140 50"
                  fill="none"
                  aria-hidden="true"
                  className="hidden sm:block w-20 md:w-24 xl:w-28 mt-6 text-accent shrink-0"
                >
                  <path
                    d="M4 36 C 42 22, 86 16, 130 18"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M116 9 L 132 18 L 118 29"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <p className="mt-7 max-w-md font-mono text-[11px] sm:text-xs leading-[1.75] tracking-[0.12em] uppercase text-muted">
                Have a product, role, or technical challenge in mind? Let&apos;s ship something
                clean and built to last.
              </p>

              <div className="mt-7">
                <ContactCta />
              </div>
            </MotionReveal>

            {/* RIGHT (7 cols): Full, Bright, Unobstructed Natural-Color Desk Setup */}
            <MotionReveal delay={0.08} className="lg:col-span-7">
              <div className="relative">
                {/* Crisp Swiss Editorial Photo Frame — 100% Unobstructed */}
                <div className="relative w-full aspect-[1600/1008] overflow-hidden border border-black/[0.08] shadow-[0_20px_50px_rgba(17,17,17,0.12)] bg-[#141414]">
                  <Image
                    src="/contact-setup-v3.jpg"
                    alt="John Dave's dual-screen mobile and full-stack development desk setup"
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                </div>

                {/* Clean Editorial Caption & Coordinates Strip Below the Frame (Zero Overlap) */}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.18em] uppercase text-faint tabular">
                  <span className="text-ink/75 font-semibold">
                    WORKSTATION <span className="text-accent mx-1">/</span> ALBAY, PHILIPPINES
                  </span>
                  <span>
                    13.1391° N <span className="text-ink/25 mx-1.5">/</span> 123.7438° E
                  </span>
                </div>
              </div>
            </MotionReveal>
          </div>
        </div>

        {/* Hairline 4-Column Direct Contact Strip */}
        <div className="border-t border-line bg-surface/95 relative z-10">
          <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-l border-line [&>*]:border-r [&>*]:border-b lg:[&>*]:border-b-0 [&>*]:border-line">
              {contactLinks.map((link) => (
                <ContactRow key={link.label} link={link} />
              ))}
            </div>
          </div>
        </div>
      </ContactModalProvider>
    </section>
  );
}
