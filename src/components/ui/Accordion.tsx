"use client";

import { useState } from "react";
import type { FaqItem } from "@/types";

export function Accordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="rounded-[22px] border border-line bg-card overflow-hidden">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className={i > 0 ? "border-t border-line" : ""}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left md:px-7"
            >
              <span className="text-[16px] font-semibold text-fg md:text-[17px]">
                {item.q}
              </span>
              <span
                aria-hidden="true"
                className={`shrink-0 text-fg-mute transition-transform duration-200 ${
                  isOpen ? "rotate-45" : ""
                }`}
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path
                    d="M9 3v12M3 9h12"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </button>
            <div className="accordion-panel" data-open={isOpen}>
              <div>
                <p className="px-5 pb-5 text-[15px] leading-relaxed text-fg-soft md:px-7">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
