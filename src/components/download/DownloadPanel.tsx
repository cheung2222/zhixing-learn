"use client";

import { useEffect, useState } from "react";
import { downloadFeatures, installSteps, releases } from "@/data/releases";
import { Button } from "@/components/ui/Button";

type Detected = {
  platform: "windows" | "macos" | "other";
  arch: "x86_64" | "aarch64" | null;
};

function detect(): Detected {
  if (typeof navigator === "undefined") return { platform: "other", arch: null };
  const ua = navigator.userAgent.toLowerCase();
  const platform = /win/.test(ua)
    ? "windows"
    : /mac/.test(ua)
      ? "macos"
      : "other";
  let arch: Detected["arch"] = null;
  if (/arm|aarch64/.test(ua)) arch = "aarch64";
  else if (/win64|x86_64|amd64|x64|macintosh|intel/.test(ua)) arch = "x86_64";
  // Windows on ARM reports Win64 sometimes; try UAData when available
  const nav = navigator as Navigator & { userAgentData?: { architecture?: string } };
  if (nav.userAgentData?.architecture) {
    const a = nav.userAgentData.architecture.toLowerCase();
    if (a.includes("arm")) arch = "aarch64";
    else if (a.includes("x86") || a.includes("x64")) arch = "x86_64";
  }
  return { platform, arch };
}

function DownloadButton({
  href,
  label,
  primary = true,
}: {
  href: string;
  label: string;
  primary?: boolean;
}) {
  return (
    <Button href={href} variant={primary ? "primary" : "secondary"} arrow>
      {label}
    </Button>
  );
}

export function DownloadPanel() {
  const [detected, setDetected] = useState<Detected>({ platform: "other", arch: null });
  const [tab, setTab] = useState<"windows" | "macos">("windows");

  useEffect(() => {
    const d = detect();
    setDetected(d);
    if (d.platform === "macos") setTab("macos");
    if (d.platform === "windows") setTab("windows");
  }, []);

  return (
    <div>
      {/* capability grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {downloadFeatures.map((f) => (
          <article key={f.title} className="hover-lift rounded-[20px] border border-line bg-card p-6">
            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-[14px] bg-primary-faint text-[20px]">
              <span aria-hidden="true">{f.icon}</span>
            </div>
            <h3 className="text-[16px] font-bold text-fg">{f.title}</h3>
            <p className="mt-1.5 text-[14px] leading-relaxed text-fg-soft">{f.desc}</p>
          </article>
        ))}
      </div>

      {/* version list */}
      <h2 className="mt-16 text-[22px] font-bold text-fg">全部版本</h2>
      <div className="mt-5 space-y-3">
        {releases.map((r) => {
          const isThisDevice =
            detected.platform === r.platform && detected.arch === r.arch;
          return (
            <div
              key={r.id}
              className={`flex flex-col gap-4 rounded-[18px] border p-5 md:flex-row md:items-center md:justify-between ${
                isThisDevice ? "border-primary-strong bg-primary-faint" : "border-line bg-card"
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-[16px] font-semibold text-fg">
                    {r.platformLabel} · {r.archLabel}
                  </p>
                  {isThisDevice ? (
                    <span className="rounded-full bg-primary-strong px-2.5 py-0.5 text-[11px] font-semibold text-white">
                      这台电脑
                    </span>
                  ) : null}
                </div>
                <p className="mt-1 text-[13px] text-fg-mute">
                  版本 {r.version} · {r.size} · 发布于 {r.date}
                </p>
                <p className="mt-1 break-all font-mono text-[11px] text-fg-mute">
                  SHA-256: {r.sha256.slice(0, 32)}…
                </p>
              </div>
              <div className="shrink-0">
                <DownloadButton
                  href={`/download/${r.platform}-${r.arch}`}
                  label={`下载 ${r.version}`}
                  primary={isThisDevice}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* install steps */}
      <h2 className="mt-16 text-[22px] font-bold text-fg">安装步骤</h2>
      <div className="mt-5 inline-flex rounded-full border border-line bg-card p-1">
        {(["windows", "macos"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`rounded-full px-5 py-2 text-[14px] font-medium transition-colors ${
              tab === t ? "bg-primary-strong text-white" : "text-fg-soft hover:bg-bg-soft"
            }`}
          >
            {t === "windows" ? "Windows" : "macOS"}
          </button>
        ))}
      </div>

      <ol className="mt-6 grid gap-4 md:grid-cols-3">
        {installSteps[tab].map((step, i) => (
          <li key={step.title} className="rounded-[18px] border border-line bg-card p-6">
            <p className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary-faint text-[13px] font-bold text-primary-deep">
              {i + 1}
            </p>
            <h3 className="mt-3 text-[16px] font-semibold text-fg">{step.title}</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-fg-soft">{step.desc}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
