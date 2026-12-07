"use client";

import { useState } from "react";

export function VideoShell({
  title,
  sub,
  variant = "teal",
}: {
  title: string;
  sub?: string;
  variant?: "teal" | "indigo" | "amber";
}) {
  const [playing, setPlaying] = useState(false);

  const bg =
    variant === "indigo"
      ? "linear-gradient(135deg,#4338ca,#312e81)"
      : variant === "amber"
        ? "linear-gradient(135deg,#b45309,#78350f)"
        : "linear-gradient(135deg,#0f766e,#134e4a)";

  return (
    <div>
      {title ? (
        <h2 className="section-title text-center text-fg">{title}</h2>
      ) : null}
      {sub ? <p className="lede mx-auto mt-4 max-w-2xl text-center">{sub}</p> : null}

      <div className="mt-8 overflow-hidden rounded-[24px] border border-line bg-card shadow-sm">
        <div
          className="relative aspect-video cursor-pointer"
          style={{ background: bg }}
          onClick={() => setPlaying((v) => !v)}
          role="button"
          tabIndex={0}
          aria-label={playing ? "暂停演示" : "播放演示"}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setPlaying((v) => !v);
            }
          }}
        >
          <svg
            viewBox="0 0 960 540"
            className="absolute inset-0 h-full w-full opacity-90"
            aria-hidden="true"
          >
            <rect x="120" y="120" width="300" height="200" rx="18" fill="rgba(255,255,255,0.12)" />
            <rect x="150" y="156" width="130" height="12" rx="6" fill="rgba(255,255,255,0.55)" />
            <rect x="150" y="186" width="200" height="9" rx="4" fill="rgba(255,255,255,0.3)" />
            <rect x="150" y="208" width="170" height="9" rx="4" fill="rgba(255,255,255,0.3)" />
            <rect x="520" y="150" width="320" height="220" rx="22" fill="rgba(255,255,255,0.1)" />
            <circle cx="610" cy="230" r="38" fill="rgba(251,191,36,0.8)" />
            <rect x="680" y="206" width="110" height="11" rx="5" fill="rgba(255,255,255,0.5)" />
            <rect x="680" y="232" width="84" height="9" rx="4" fill="rgba(255,255,255,0.3)" />
          </svg>

          {!playing ? (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="inline-flex h-[72px] w-[72px] items-center justify-center rounded-full bg-white/95 shadow-lg">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M8 5.5v13l11-6.5-11-6.5Z" />
                </svg>
              </span>
            </div>
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="rounded-full bg-black/35 px-4 py-2 text-[13px] text-white">
                演示播放中（占位视频）
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-3 px-4 py-3">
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
          <div className="h-1.5 flex-1 rounded-full bg-line">
            <div
              className="h-full rounded-full bg-primary-strong"
              style={{ width: playing ? "38%" : "0%" }}
            />
          </div>
          <span className="text-[12px] text-fg-mute">1×</span>
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-fg-mute hover:bg-bg-soft"
            aria-label="全屏"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 9V5h4M20 9V5h-4M4 15v4h4M20 15v4h-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
