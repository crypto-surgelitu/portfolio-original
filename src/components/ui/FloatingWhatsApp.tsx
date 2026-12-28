'use client';

import { Phone } from "lucide-react";
import { floatingContactNotice } from "@/config/contact";

export default function FloatingWhatsApp() {
  return (
    <a
      href={floatingContactNotice.href}
      aria-label={floatingContactNotice.ariaLabel}
      className="
        group
        fixed bottom-6 right-6 z-50
        flex items-center justify-center
        w-14 h-14
        bg-[#25D366] hover:bg-[#22C55E]
        rounded-full
        shadow-md
        transition-transform duration-200 ease-in-out
        hover:scale-110
      "
    >
      <span
        aria-hidden="true"
        className="
          pointer-events-none
          absolute bottom-full right-0 mb-3
          w-max max-w-[240px]
          rounded-lg
          bg-surface-container-high border border-border-subtle
          px-3 py-2
          text-xs leading-relaxed text-right
          text-on-surface
          shadow-md
          opacity-0
          transition-opacity duration-200
          group-hover:opacity-100
          group-focus-visible:opacity-100
        "
      >
        {floatingContactNotice.tooltip}
      </span>
      <Phone className="w-7 h-7 text-white" strokeWidth={2.25} aria-hidden="true" />
    </a>
  );
}
