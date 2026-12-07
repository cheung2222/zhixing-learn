import type { Metadata } from "next";
import { SubjectCard } from "@/components/course/Cards";
import { Reveal } from "@/components/ui/Reveal";
import { courseCount } from "@/data/courses";
import { subjects } from "@/data/subjects";

export const metadata: Metadata = {
  title: "全部课程",
  description:
    "知行学课程总览：16 个学科方向，覆盖编程、数学、经济学、设计、英语、化学、物理、生物、商业与金融、医疗与健康、地理、法律、语文、建筑、心理学与通用技能。",
};

export default function CoursesPage() {
  return (
    <section className="container-x section-y">
      <Reveal>
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-card px-3.5 py-1.5 text-[13px] font-medium text-primary-deep">
            <span aria-hidden="true" className="inline-block h-2 w-2 rounded-full bg-primary" />
            探索
          </p>
          <h1 className="display-title text-[clamp(32px,5vw,52px)] text-fg">
            多学科融合学习
          </h1>
          <p className="lede mt-5">
            16 个学科方向，同一套学习闭环与 AI 能力。每个学科下分若干子分类，课程随学随练。
          </p>
        </div>
      </Reveal>

      <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {subjects.map((s, i) => (
          <Reveal key={s.slug} delay={(i % 8) * 40}>
            <SubjectCard subject={s} count={courseCount(s.slug)} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
