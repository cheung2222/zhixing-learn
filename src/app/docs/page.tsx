import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "文档中心",
  description: "知行学文档中心：快速开始、学习台、语伴导师、教学台与桌面端使用指南。",
};

const docs = [
  {
    slug: "quick-start",
    title: "快速开始",
    desc: "三步上手：注册、定第一个目标、完成第一次练习。",
  },
  {
    slug: "goals",
    title: "目标与计划",
    desc: "如何把一个模糊目标拆成每周做得到的里程碑。",
  },
  {
    slug: "milestones",
    title: "里程碑与复习",
    desc: "掌握度如何计算，复习任务为什么会在今天出现。",
  },
  {
    slug: "language-tutor",
    title: "语伴导师指南",
    desc: "语言与导师选择、母语切换、练习复盘怎么用。",
  },
  {
    slug: "school-mode",
    title: "教学台指南",
    desc: "课件生成、A3 试卷排版、拍照批改与班级学情。",
  },
  {
    slug: "desktop",
    title: "桌面端与 MCP",
    desc: "安装、Skills、MCP 接入与本地文件权限。",
  },
];

export default function DocsPage() {
  return (
    <section className="container-x section-y">
      <Reveal>
        <div className="mx-auto max-w-3xl">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-card px-3.5 py-1.5 text-[13px] font-medium text-primary-deep">
            <span aria-hidden="true" className="inline-block h-2 w-2 rounded-full bg-primary" />
            文档
          </p>
          <h1 className="display-title text-[clamp(30px,4.5vw,48px)] text-fg">文档中心</h1>
          <p className="lede mt-5">
            从快速开始到进阶能力。每篇文档只解决一个具体问题。
          </p>
        </div>
      </Reveal>

      <Reveal>
        <div className="mx-auto mt-12 grid max-w-4xl gap-4 md:grid-cols-2">
          {docs.map((d) => (
            <Link
              key={d.slug}
              href={`/docs/${d.slug}`}
              className="hover-lift rounded-[18px] border border-line bg-card p-6"
            >
              <h2 className="text-[17px] font-bold text-fg">{d.title}</h2>
              <p className="mt-2 text-[14px] leading-relaxed text-fg-soft">{d.desc}</p>
              <p className="mt-4 text-[13px] font-semibold text-primary">
                阅读文档 →
              </p>
            </Link>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
