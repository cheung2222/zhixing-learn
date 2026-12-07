import Link from "next/link";
import type { Course, Subject } from "@/types";

export function SubjectCard({ subject, count }: { subject: Subject; count: number }) {
  return (
    <Link
      href={`/courses/${subject.slug}`}
      className="hover-lift group block overflow-hidden rounded-[20px] border border-line bg-card"
    >
      <div
        className="subject-tile relative flex h-32 items-center justify-center text-[38px] transition-transform duration-200 group-hover:scale-[1.03]"
        style={
          {
            "--tile-a": subject.tile[0],
            "--tile-b": subject.tile[1],
          } as React.CSSProperties
        }
      >
        <span aria-hidden="true">{subject.icon}</span>
      </div>
      <div className="px-5 py-4">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[16px] font-bold text-fg">{subject.zh}</p>
          <span className="rounded-full bg-primary-faint px-2 py-0.5 text-[11px] font-medium text-primary-deep">
            {count} 门课程
          </span>
        </div>
        <p className="mt-0.5 text-[11px] font-semibold tracking-[0.12em] text-fg-mute">
          {subject.en}
        </p>
      </div>
    </Link>
  );
}

export function CourseCard({ course }: { course: Course }) {
  return (
    <Link
      href={`/c/${course.subject}/${course.slug}`}
      className="hover-lift group block overflow-hidden rounded-[18px] border border-line bg-card"
    >
      <div
        className="subject-tile relative flex h-28 items-center justify-center"
        style={
          {
            "--tile-a": "var(--primary)",
            "--tile-b": "var(--primary-deep)",
          } as React.CSSProperties
        }
      >
        <span className="text-[13px] font-semibold uppercase tracking-[0.18em] text-white/90">
          {course.subject}
        </span>
        {course.hasInteractive ? (
          <span className="absolute right-2.5 top-2.5 rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-medium text-white">
            含互动
          </span>
        ) : null}
      </div>
      <div className="p-4">
        <h3 className="text-[15px] font-semibold leading-snug text-fg transition-colors group-hover:text-primary">
          {course.title}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-fg-mute">
          {course.summary}
        </p>
      </div>
    </Link>
  );
}
