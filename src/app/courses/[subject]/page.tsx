import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CourseCard } from "@/components/course/Cards";
import { Reveal } from "@/components/ui/Reveal";
import { getCategoriesBySubject, getCoursesBySubject } from "@/data/courses";
import { getSubject, subjects } from "@/data/subjects";

type Props = { params: Promise<{ subject: string }> };

export function generateStaticParams() {
  return subjects.map((s) => ({ subject: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { subject: slug } = await params;
  const subject = getSubject(slug);
  if (!subject) return { title: "页面未找到" };
  return {
    title: `${subject.zh}课程`,
    description: `${subject.zh}（${subject.en}）课程列表：${subject.tagline}`,
  };
}

export default async function SubjectPage({ params }: Props) {
  const { subject: slug } = await params;
  const subject = getSubject(slug);
  if (!subject) notFound();

  const categories = getCategoriesBySubject(slug);
  const courses = getCoursesBySubject(slug);

  return (
    <section className="container-x section-y">
      <Reveal>
        <nav className="mb-6 text-[13px] text-fg-mute" aria-label="面包屑">
          <Link href="/courses" className="hover:text-primary">
            全部课程
          </Link>
          <span className="mx-1.5">/</span>
          <span className="text-fg">{subject.zh}</span>
        </nav>

        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div
              className="subject-tile mb-5 inline-flex h-16 w-16 items-center justify-center rounded-[18px] text-[30px]"
              style={
                {
                  "--tile-a": subject.tile[0],
                  "--tile-b": subject.tile[1],
                } as React.CSSProperties
              }
            >
              <span aria-hidden="true">{subject.icon}</span>
            </div>
            <h1 className="display-title text-[clamp(30px,4.5vw,48px)] text-fg">
              {subject.zh}
              <span className="ml-3 align-middle text-[14px] font-semibold tracking-[0.14em] text-fg-mute">
                {subject.en}
              </span>
            </h1>
            <p className="lede mt-4">{subject.tagline}</p>
          </div>
          <p className="rounded-full border border-line bg-card px-4 py-2 text-[13px] text-fg-soft">
            {categories.length} 个子分类 · {courses.length} 门课程
          </p>
        </div>
      </Reveal>

      <div className="mt-12 space-y-12">
        {categories.map((cat, ci) => {
          const catCourses = courses.filter((c) => c.category === cat.slug);
          return (
            <Reveal key={cat.slug} delay={ci * 40}>
              <section>
                <div className="mb-5 flex items-center gap-3">
                  <h2 className="text-[20px] font-bold text-fg md:text-[22px]">{cat.zh}</h2>
                  <span className="rounded-full bg-primary-faint px-2.5 py-0.5 text-[12px] font-medium text-primary-deep">
                    {catCourses.length} 门课程
                  </span>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {catCourses.map((c) => (
                    <CourseCard key={c.slug} course={c} />
                  ))}
                </div>
              </section>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
