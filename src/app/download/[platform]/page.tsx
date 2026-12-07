import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { releases } from "@/data/releases";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

type Props = { params: Promise<{ platform: string }> };

const valid = new Set(releases.map((r) => `${r.platform}-${r.arch}`));

export function generateStaticParams() {
  return releases.map((r) => ({ platform: `${r.platform}-${r.arch}` }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { platform } = await params;
  return {
    title: `下载 · ${platform}`,
    description: "知行学桌面端安装包下载与校验信息。",
  };
}

export default async function DownloadPlatformPage({ params }: Props) {
  const { platform } = await params;
  if (!valid.has(platform)) notFound();
  const release = releases.find((r) => `${r.platform}-${r.arch}` === platform)!;

  return (
    <section className="container-x section-y">
      <Reveal>
        <div className="mx-auto max-w-2xl rounded-[24px] border border-line bg-card p-8 md:p-10">
          <p className="text-[13px] font-semibold uppercase tracking-wide text-primary">
            下载
          </p>
          <h1 className="mt-2 text-[28px] font-extrabold text-fg md:text-[34px]">
            {release.platformLabel} · {release.archLabel}
          </h1>
          <p className="mt-3 text-[15px] text-fg-soft">
            版本 {release.version} · {release.size} · 发布于 {release.date}
          </p>

          <div className="mt-6 rounded-[14px] bg-bg-soft p-4">
            <p className="text-[12px] font-semibold text-fg-mute">SHA-256 校验值</p>
            <p className="mt-1 break-all font-mono text-[12px] text-fg-soft">{release.sha256}</p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/download" arrow>
              开始下载
            </Button>
            <Link
              href="/docs"
              className="inline-flex items-center gap-1.5 px-4 py-3 text-[15px] font-semibold text-primary hover:text-primary-deep"
            >
              查看安装文档
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <p className="mt-6 text-[13px] text-fg-mute">
            提示：下载后请核对 SHA-256 校验值，确保安装包未被篡改。
          </p>
        </div>
      </Reveal>
    </section>
  );
}
