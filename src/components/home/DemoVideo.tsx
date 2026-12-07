"use client";

import { useState } from "react";
import { homeCopy } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function DemoVideo() {
  const { demo } = homeCopy;
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  return (
    <section id="demo" className="section-y bg-bg-soft">
      <div className="container-x">
        <Reveal>
          <SectionHeading title={demo.title} sub={demo.sub} />
        </Reveal>

        <Reveal delay={60}>
          <div className="mx-auto max-w-4xl">
            <div className="overflow-hidden rounded-[24px] border border-line bg-card shadow-sm">
              {/* poster */}
              <div
                className="relative aspect-video cursor-pointer bg-[linear-gradient(135deg,#0f766e,#134e4a)]"
                onClick={() => setPlaying((v) => !v)}
                role="button"
                tabIndex={0}
                aria-label={playing ? "暂停演示视频" : "播放演示视频"}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setPlaying((v) => !v);
                  }
                }}
              >
                {/* abstract poster art */}
                <svg
                  viewBox="0 0 960 540"
                  className="absolute inset-0 h-full w-full opacity-90"
                  aria-hidden="true"
                >
                  <rect x="80" y="110" width="360" height="220" rx="20" fill="rgba(255,255,255,0.12)" />
                  <rect x="110" y="150" width="160" height="14" rx="7" fill="rgba(255,255,255,0.55)" />
                  <rect x="110" y="184" width="240" height="10" rx="5" fill="rgba(255,255,255,0.3)" />
                  <rect x="110" y="208" width="200" height="10" rx="5" fill="rgba(255,255,255,0.3)" />
                  <rect x="500" y="140" width="360" height="260" rx="24" fill="rgba(255,255,255,0.1)" />
                  <circle cx="620" cy="230" r="46" fill="rgba(251,191,36,0.85)" />
                  <rect x="700" y="200" width="120" height="12" rx="6" fill="rgba(255,255,255,0.5)" />
                  <rect x="700" y="228" width="90" height="10" rx="5" fill="rgba(255,255,255,0.3)" />
                  <path d="M560 320c40-30 90-40 160-30" stroke="rgba(255,255,255,0.5)" strokeWidth="4" strokeLinecap="round" fill="none" />
                  <path d="M700 286l16 12-20 6" stroke="rgba(255,255,255,0.5)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                </svg>

                {!playing ? (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="inline-flex h-[72px] w-[72px] items-center justify-center rounded-full bg-white/95 text-primary-deep shadow-lg transition-transform hover:scale-105">
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M8 5.5v13l11-6.5-11-6.5Z" />
                      </svg>
                    </span>
                  </div>
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="rounded-full bg-black/35 px-4 py-2 text-[13px] text-white">
                      演示播放中（占位视频，无声音）
                    </div>
                  </div>
                )}
              </div>

              {/* custom control bar */}
              <div className="flex flex-wrap items-center gap-3 px-4 py-3">
                <button
                  type="button"
                  aria-label={playing ? "暂停" : "播放"}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary-faint text-primary-deep"
                  onClick={() => setPlaying((v) => !v)}
                >
                  {playing ? (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <rect x="6" y="5" width="4" height="14" rx="1" />
                      <rect x="14" y="5" width="4" height="14" rx="1" />
                    </svg>
                  ) : (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M8 5.5v13l11-6.5-11-6.5Z" />
                    </svg>
                  )}
                </button>

                <span className="text-[12px] tabular-nums text-fg-mute">0:00 / 1:00</span>

                <div className="h-1.5 min-w-[120px] flex-1 rounded-full bg-line">
                  <div
                    className="h-full rounded-full bg-primary-strong transition-[width] duration-300"
                    style={{ width: playing ? "42%" : "0%" }}
                  />
                </div>

                <label className="flex items-center gap-1.5 text-[12px] text-fg-mute">
                  <span className="sr-only">播放倍速</span>
                  <select
                    className="rounded-full border border-line bg-bg px-2 py-1 text-[12px] text-fg"
                    value={speed}
                    onChange={(e) => setSpeed(Number(e.target.value))}
                  >
                    <option value={0.75}>0.75×</option>
                    <option value={1}>1×</option>
                    <option value={1.25}>1.25×</option>
                    <option value={1.5}>1.5×</option>
                    <option value={2}>2×</option>
                  </select>
                </label>

                <button
                  type="button"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full text-fg-mute hover:bg-bg-soft"
                  aria-label="全屏"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M4 9V5h4M20 9V5h-4M4 15v4h4M20 15v4h-4"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
