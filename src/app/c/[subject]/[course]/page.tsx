import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { courses, getCourse, getCoursesBySubject } from "@/data/courses";
import { getSubject } from "@/data/subjects";

type Props = {
  params: Promise<{ subject: string; course: string }>;
};

export function generateStaticParams() {
  return courses.map((c) => ({ subject: c.subject, course: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { subject: s, course: c } = await params;
  const course = getCourse(s, c);
  if (!course) return { title: "页面未找到" };
  return {
    title: course.title,
    description: course.summary,
  };
}

export default async function CoursePage({ params }: Props) {
  const { subject: s, course: c } = await params;
  const course = getCourse(s, c);
  const subject = getSubject(s);
  if (!course || !subject) notFound();

  const related = getCoursesBySubject(s)
    .filter((x) => x.slug !== course.slug)
    .slice(0, 3);

  return (
    <section className="container-x section-y">
      <Reveal>
        <nav className="mb-6 text-[13px] text-fg-mute" aria-label="面包屑">
          <Link href="/courses" className="hover:text-primary">
            全部课程
          </Link>
          <span className="mx-1.5">/</span>
          <Link href={`/courses/${subject.slug}`} className="hover:text-primary">
            {subject.zh}
          </Link>
          <span className="mx-1.5">/</span>
          <span className="text-fg">{course.title}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <div
              className="subject-tile mb-6 flex h-44 w-full items-center justify-center rounded-[22px] text-[52px]"
              style={
                {
                  "--tile-a": subject.tile[0],
                  "--tile-b": subject.tile[1],
                } as React.CSSProperties
              }
            >
              <span aria-hidden="true">{subject.icon}</span>
            </div>

            <h1 className="display-title text-[clamp(28px,4vw,42px)] text-fg">
              {course.title}
            </h1>
            <p className="lede mt-4">{course.summary}</p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <span className="rounded-full border border-line bg-card px-3 py-1.5 text-[12px] text-fg-soft">
                {course.chapters.length} 个章节
              </span>
              {course.hasInteractive ? (
                <span className="rounded-full border border-line bg-card px-3 py-1.5 text-[12px] text-fg-soft">
                  含互动演示
                </span>
              ) : null}
              <span className="rounded-full border border-line bg-card px-3 py-1.5 text-[12px] text-fg-soft">
                分节测验
              </span>
            </div>

            <div className="mt-8">
              <Button href={`/c/${course.subject}/${course.slug}/${course.chapters[0].slug}`} arrow>
                开始学习
              </Button>
            </div>
          </div>

          <aside>
            <h2 className="text-[17px] font-bold text-fg">章节大纲</h2>
            <ol className="mt-4 space-y-2.5">
              {course.chapters.map((ch, i) => (
                <li key={ch.slug}>
                  <Link
                    href={`/c/${course.subject}/${course.slug}/${ch.slug}`}
                    className="flex items-start gap-3 rounded-[14px] border border-line bg-card px-4 py-3.5 transition-colors hover:border-primary-strong hover:bg-primary-faint"
                  >
                    <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary-faint text-[12px] font-semibold text-primary-deep">
                      {i + 1}
                    </span>
                    <span>
                      <span className="block text-[14px] font-medium text-fg">{ch.title}</span>
                      <span className="mt-0.5 block text-[12px] leading-relaxed text-fg-mute">
                        {ch.summary}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </Reveal>

      {related.length > 0 ? (
        <Reveal>
          <div className="mt-16">
            <h2 className="text-[20px] font-bold text-fg">相关课程</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/c/${r.subject}/${r.slug}`}
                  className="rounded-[16px] border border-line bg-card p-5 transition-colors hover:border-primary-strong"
                >
                  <p className="text-[15px] font-semibold text-fg">{r.title}</p>
                  <p className="mt-1.5 line-clamp-2 text-[13px] text-fg-mute">{r.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        </Reveal>
      ) : null}
    </section>
  );
}
