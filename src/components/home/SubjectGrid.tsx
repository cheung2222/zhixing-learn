import Link from "next/link";
import { homeCopy } from "@/data/site";
import { subjects } from "@/data/subjects";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function SubjectGrid() {
  const { subjects: copy } = homeCopy;
  return (
    <section className="section-y">
      <div className="container-x">
        <Reveal>
          <SectionHeading title={copy.title} sub={copy.sub} />
        </Reveal>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {subjects.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 8) * 40}>
              <Link
                href={`/courses/${s.slug}`}
                className="hover-lift group block overflow-hidden rounded-[20px] border border-line bg-card"
              >
                <div
                  className="subject-tile relative flex h-28 items-center justify-center text-[34px] transition-transform duration-200 group-hover:scale-[1.03] md:h-32"
                  style={
                    {
                      "--tile-a": s.tile[0],
                      "--tile-b": s.tile[1],
                    } as React.CSSProperties
                  }
                >
                  <span aria-hidden="true">{s.icon}</span>
                </div>
                <div className="px-4 py-3.5">
                  <p className="text-[15px] font-bold text-fg">{s.zh}</p>
                  <p className="mt-0.5 text-[11px] font-semibold tracking-[0.12em] text-fg-mute">
                    {s.en}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href={copy.href}
            className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-primary hover:text-primary-deep"
          >
            {copy.linkLabel}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
