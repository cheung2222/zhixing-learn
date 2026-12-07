import type { Metadata } from "next";
import { DownloadPanel } from "@/components/download/DownloadPanel";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "下载桌面端",
  description:
    "下载知行学桌面端（Windows / macOS）：生成讲解视频、教学互动，支持 MCP 与 Skills，本机文件不外传。",
};

export default function DownloadPage() {
  return (
    <section className="container-x section-y">
      <Reveal>
        <div className="max-w-3xl">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-card px-3.5 py-1.5 text-[13px] font-medium text-primary-deep">
            <span aria-hidden="true" className="inline-block h-2 w-2 rounded-full bg-primary" />
            桌面端 {site.version}
          </p>
          <h1 className="display-title text-[clamp(32px,5vw,52px)] text-fg">
            装进电脑，
            <span className="underline-doodle">多做四件事</span>
          </h1>
          <p className="lede mt-5">
            网页端把学习闭环跑通；桌面端在此之上，让你生成讲解视频、教学互动，接入 MCP 与自定义
            Skills，并直接处理本机文件——文件不出这台电脑。
          </p>
        </div>
      </Reveal>

      <div className="mt-12">
        <DownloadPanel />
      </div>
    </section>
  );
}
