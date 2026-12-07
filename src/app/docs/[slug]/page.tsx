import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/ui/Reveal";

type Props = { params: Promise<{ slug: string }> };

const docs: Record<string, { title: string; sections: { h: string; p: string }[] }> = {
  "quick-start": {
    title: "快速开始",
    sections: [
      { h: "第一步：创建账号", p: "使用邮箱或手机号注册。登录后即可使用免费版全部核心功能，无需绑卡。" },
      { h: "第二步：说一个目标", p: "在学习台输入类似「两个月搞懂高中函数」的目标，系统会拆成每周任务。" },
      { h: "第三步：完成第一次闭环", p: "按今日清单学一节、做几道题。错题会被归类，复习自动排进日程。" },
    ],
  },
  goals: {
    title: "目标与计划",
    sections: [
      { h: "目标怎么写更容易被拆好", p: "包含「时间范围 + 具体对象 + 期望程度」三个要素，例如「3 周内能独立写 SQL 多表查询」。" },
      { h: "计划可以随时改吗", p: "可以。里程碑与每周任务都支持手动调整，也可以直接对 Agent 说出新的时间安排。" },
      { h: "每周任务太多怎么办", p: "把可用学习时长改小一点，或推迟某个里程碑。系统会自动压缩本周任务量。" },
    ],
  },
  milestones: {
    title: "里程碑与复习",
    sections: [
      { h: "掌握度是怎么算的", p: "综合正确率、间隔时间与题型难度，按知识点单独计算，而不是一个总分。" },
      { h: "复习任务什么时候出现", p: "按遗忘节奏，在你快要忘掉的时候推给你。连续答对会拉长下一次复习间隔。" },
      { h: "能不能关掉复习提醒", p: "可以。在学习台的「节奏」设置里关闭提醒，复习仍会保留在清单中，只是不再推送。" },
    ],
  },
  "language-tutor": {
    title: "语伴导师指南",
    sections: [
      { h: "如何选择语言与导师", p: "进入语伴导师后选择目标语言与导师风格（耐心讲解 / 正常语速 / 进阶挑战）。" },
      { h: "母语切换怎么用", p: "对话中点任意句子即可查看母语精讲；也可设置为自动在难句处插入讲解。" },
      { h: "复盘包含什么", p: "逐句对照你的原句与推荐表达、高频错误归纳、下次练习重点。" },
    ],
  },
  "school-mode": {
    title: "教学台指南",
    sections: [
      { h: "生成课件与试卷", p: "描述年级、章节、题型与难度，即可生成可编辑初稿，支持导出常见格式。" },
      { h: "A3 试卷排版", p: "一键切换 A3/A4，答题卡与卷面同步重排，页脚含班级姓名栏。" },
      { h: "拍照批改与学情", p: "客观题即时出分，主观题给参考评分；老师确认后生效，并按知识点汇总班级掌握度。" },
    ],
  },
  desktop: {
    title: "桌面端与 MCP",
    sections: [
      { h: "安装与登录", p: "从下载页选择对应架构安装包。首次启动用网页账号登录即可同步进度。" },
      { h: "Skills 与 MCP", p: "在设置 → 扩展中接入 MCP 服务与自定义 Skills，把重复工作交给 Agent。" },
      { h: "本地文件安全", p: "桌面端可读写你授权的本机文件；这些文件默认不上传，处理过程留在本机。" },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(docs).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const doc = docs[slug];
  return { title: doc ? `${doc.title} · 文档` : "文档", description: doc?.sections[0]?.p };
}

export default async function DocPage({ params }: Props) {
  const { slug } = await params;
  const doc = docs[slug];
  if (!doc) notFound();

  return (
    <section className="container-x section-y">
      <Reveal>
        <article className="mx-auto max-w-3xl">
          <nav className="mb-6 text-[13px] text-fg-mute" aria-label="面包屑">
            <Link href="/docs" className="hover:text-primary">
              文档中心
            </Link>
            <span className="mx-1.5">/</span>
            <span className="text-fg">{doc.title}</span>
          </nav>
          <h1 className="display-title text-[clamp(28px,3.5vw,40px)] text-fg">
            {doc.title}
          </h1>
          <div className="mt-10 space-y-10">
            {doc.sections.map((s) => (
              <section key={s.h}>
                <h2 className="text-[20px] font-bold text-fg">{s.h}</h2>
                <p className="mt-3 text-[16px] leading-[1.9] text-fg-soft">{s.p}</p>
              </section>
            ))}
          </div>
        </article>
      </Reveal>
    </section>
  );
}
