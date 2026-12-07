import { homeCopy } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Philosophy() {
  const { philosophy } = homeCopy;
  return (
    <section className="section-y">
      <div className="container-x">
        <Reveal>
          <SectionHeading title={philosophy.title} sub={philosophy.sub} />
        </Reveal>
        <div className="grid gap-6 md:grid-cols-3">
          {philosophy.items.map((item, i) => (
            <Reveal key={item.title} delay={i * 70}>
              <article className="hover-lift h-full rounded-[22px] border border-line bg-card p-7">
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-[16px] bg-primary-faint text-[22px]">
                  <span aria-hidden="true">{item.icon}</span>
                </div>
                <h3 className="text-[19px] font-bold text-fg">{item.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-fg-soft">{item.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
