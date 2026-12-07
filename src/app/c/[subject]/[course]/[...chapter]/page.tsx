import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { courses, getChapter, getCourse } from "@/data/courses";
import { getSubject } from "@/data/subjects";

type Props = {
  params: Promise<{ subject: string; course: string; chapter: string[] }>;
};

export function generateStaticParams() {
  return courses.flatMap((c) =>
    c.chapters.map((ch) => ({
      subject: c.subject,
      course: c.slug,
      chapter: [ch.slug],
    }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { subject: s, course: c, chapter: ch } = await params;
  const course = getCourse(s, c);
  const chapter = course ? getChapter(course, ch) : undefined;
  if (!course || !chapter) return { title: "页面未找到" };
  return {
    title: chapter.title,
    description: chapter.summary,
  };
}

export default async function ChapterPage({ params }: Props) {
  const { subject: s, course: c, chapter: ch } = await params;
  const course = getCourse(s, c);
  const subject = getSubject(s);
  const chapter = course ? getChapter(course, ch) : undefined;
  if (!course || !subject || !chapter) notFound();

  const idx = course.chapters.findIndex((x) => x.slug === chapter.slug);
  const prev = idx > 0 ? course.chapters[idx - 1] : null;
  const next = idx < course.chapters.length - 1 ? course.chapters[idx + 1] : null;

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
          <Link href={`/c/${course.subject}/${course.slug}`} className="hover:text-primary">
            {course.title}
          </Link>
          <span className="mx-1.5">/</span>
          <span className="text-fg">章节</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <article>
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-primary">
              第 {idx + 1} 章 · 共 {course.chapters.length} 章
            </p>
            <h1 className="mt-2 text-[clamp(26px,3.5vw,38px)] font-extrabold leading-snug text-fg">
              {chapter.title}
            </h1>
            <p className="lede mt-4">{chapter.summary}</p>

            <div className="mt-8 rounded-[18px] border border-line bg-card p-6 md:p-8">
              <h2 className="text-[17px] font-bold text-fg">本节内容</h2>
              <ol className="mt-4 space-y-3">
                {chapter.sections.map((sec, i) => (
                  <li key={sec} className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-faint text-[11px] font-semibold text-primary-deep">
                      {i + 1}
                    </span>
                    <div>
                      <p className="text-[15px] font-medium text-fg">{sec}</p>
                      <p className="mt-1 text-[13px] leading-relaxed text-fg-soft">
                        {i === 0
                          ? `明确「${chapter.title}」的达成标准与前置要求。`
                          : i === 1
                            ? "概念用可操作的语言讲清楚，配图示与直觉解释。"
                            : i === 2
                              ? "拆一个完整例子，每一步给出判断依据。"
                              : i === 3
                                ? "分节测验即时反馈，错因自动归类到知识点。"
                                : "总结本节要点，并给出下一步学习建议。"}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/courses" variant="small">
                  进入练习
                </Button>
                <Button href="/interactives" variant="smallGhost">
                  打开互动演示
                </Button>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              {prev ? (
                <Link
                  href={`/c/${course.subject}/${course.slug}/${prev.slug}`}
                  className="max-w-[45%] rounded-[14px] border border-line bg-card px-4 py-3 text-[13px] text-fg-soft hover:border-primary-strong"
                >
                  <span className="block text-[11px] text-fg-mute">上一章</span>
                  <span className="mt-0.5 block font-medium text-fg">{prev.title}</span>
                </Link>
              ) : (
                <span />
              )}
              {next ? (
                <Link
                  href={`/c/${course.subject}/${course.slug}/${next.slug}`}
                  className="max-w-[45%] rounded-[14px] border border-line bg-card px-4 py-3 text-right text-[13px] text-fg-soft hover:border-primary-strong"
                >
                  <span className="block text-[11px] text-fg-mute">下一章</span>
                  <span className="mt-0.5 block font-medium text-fg">{next.title}</span>
                </Link>
              ) : (
                <Button href={`/c/${course.subject}/${course.slug}`} variant="small">
                  回到课程首页
                </Button>
              )}
            </div>
          </article>

          <aside>
            <h2 className="text-[17px] font-bold text-fg">本课目录</h2>
            <ol className="mt-4 space-y-1.5">
              {course.chapters.map((c, i) => {
                const current = c.slug === chapter.slug;
                return (
                  <li key={c.slug}>
                    <Link
                      href={`/c/${course.subject}/${course.slug}/${c.slug}`}
                      className={`flex items-start gap-2.5 rounded-[12px] px-3.5 py-2.5 text-[13px] ${
                        current
                          ? "bg-primary-faint font-semibold text-primary-deep"
                          : "text-fg-soft hover:bg-bg-soft"
                      }`}
                    >
                      <span className="tabular-nums opacity-70">{i + 1}.</span>
                      {c.title}
                    </Link>
                  </li>
                );
              })}
            </ol>
          </aside>
        </div>
      </Reveal>
    </section>
  );
}
