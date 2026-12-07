import Link from "next/link";
import { homeCopy } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ToolCards() {
  const { tools } = homeCopy;
  return (
    <section className="section-y bg-bg-soft">
      <div className="container-x">
        <Reveal>
          <SectionHeading title={tools.title} sub={tools.sub} />
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {tools.items.map((item, i) => (
            <Reveal key={item.name} delay={i * 60}>
              <article className="hover-lift flex h-full flex-col rounded-[22px] border border-line bg-card p-6">
                <h3 className="text-[18px] font-bold text-fg">{item.name}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-fg-soft">{item.value}</p>
                <ul className="mt-5 flex-1 space-y-2.5">
                  {item.points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-[14px] text-fg-soft">
                      <span aria-hidden="true" className="mt-1 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      {p}
                    </li>
                  ))}
                </ul>

                {item.download ? (
                  <div className="mt-6 space-y-3">
                    <p className="text-[12px] text-fg-mute">支持 Windows 10+ 与 macOS 13.5+</p>
                    <Button href={item.href} variant="primary" className="w-full">
                      {item.linkLabel}
                    </Button>
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    className="mt-6 inline-flex items-center gap-1.5 text-[14px] font-semibold text-primary hover:text-primary-deep"
                  >
                    {item.linkLabel}
                    <span aria-hidden="true">→</span>
                  </Link>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
