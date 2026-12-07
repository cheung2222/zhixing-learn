"use client";

import { useState } from "react";
import { plans, pricingNotes } from "@/data/plans";
import { Button } from "@/components/ui/Button";
import { formatPrice } from "@/lib/utils";

export function PricingCards() {
  const [yearly, setYearly] = useState(false);

  return (
    <div>
      {/* cycle toggle */}
      <div className="flex items-center justify-center gap-3">
        <span className={`text-[14px] font-medium ${!yearly ? "text-fg" : "text-fg-mute"}`}>
          按月
        </span>
        <button
          type="button"
          role="switch"
          aria-checked={yearly}
          aria-label="切换计费周期"
          onClick={() => setYearly((v) => !v)}
          className={`relative h-8 w-16 rounded-full border transition-colors ${
            yearly ? "border-primary-strong bg-primary-strong" : "border-line bg-bg-soft"
          }`}
        >
          <span
            className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow transition-transform duration-200 ${
              yearly ? "translate-x-8" : "translate-x-1"
            }`}
          />
        </button>
        <span className={`text-[14px] font-medium ${yearly ? "text-fg" : "text-fg-mute"}`}>
          按年
        </span>
        <span className="rounded-full bg-accent-soft px-2.5 py-1 text-[12px] font-semibold text-accent-strong">
          省 20%
        </span>
      </div>

      {/* plan cards */}
      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {plans.map((plan) => {
          const price = yearly ? plan.yearlyPerMonth : plan.monthly;
          return (
            <article
              key={plan.id}
              className={`hover-lift relative flex flex-col rounded-[24px] border p-7 ${
                plan.featured
                  ? "border-primary-strong bg-primary-faint shadow-sm"
                  : "border-line bg-card"
              }`}
            >
              {plan.featured ? (
                <span className="absolute -top-3 left-7 rounded-full bg-primary-strong px-3 py-1 text-[11px] font-semibold text-white">
                  最受欢迎
                </span>
              ) : null}

              <h3 className="text-[20px] font-bold text-fg">{plan.name}</h3>
              <p className="mt-1.5 text-[14px] text-fg-soft">{plan.tagline}</p>

              <div className="mt-6 flex items-end gap-1.5">
                <span className="text-[44px] font-extrabold leading-none tracking-tight text-fg">
                  {formatPrice(price)}
                </span>
                <span className="pb-1.5 text-[14px] text-fg-mute">/月</span>
              </div>
              <p className="mt-1.5 text-[12px] text-fg-mute">
                {plan.monthly === 0
                  ? "永久免费"
                  : yearly
                    ? `按年计费，折合每月 ${formatPrice(plan.yearlyPerMonth)}`
                    : "按月计费，可随时取消"}
              </p>

              <div className="mt-5">
                <Button href={plan.href} variant={plan.featured ? "primary" : "secondary"} className="w-full">
                  {plan.cta}
                </Button>
              </div>

              <p className="mt-6 text-[12px] font-semibold uppercase tracking-wide text-fg-mute">
                包含：
              </p>
              <ul className="mt-3 flex-1 space-y-2.5">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-[14px] text-fg-soft">
                    <span className="mt-1 inline-flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-primary-soft">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path
                          d="M6 12.5 10 16.5 18 8"
                          stroke="var(--primary-strong)"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <p className="mt-6 rounded-[12px] bg-bg-soft px-3.5 py-2.5 text-[12px] text-fg-mute">
                {plan.quota}
              </p>
            </article>
          );
        })}
      </div>

      {/* notes */}
      <ul className="mx-auto mt-12 max-w-3xl space-y-2.5">
        {pricingNotes.map((n) => (
          <li key={n} className="flex items-start gap-2.5 text-[14px] text-fg-soft">
            <span aria-hidden="true" className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            {n}
          </li>
        ))}
      </ul>
    </div>
  );
}
