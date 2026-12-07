import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { featurePages, getFeaturePage } from "@/data/features";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VideoShell } from "@/components/ui/VideoShell";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return featurePages.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getFeaturePage(slug);
  if (!page) return { title: "页面未找到" };
  return {
    title: page.name,
    description: page.heroSub,
  };
}

export default async function FeaturePage({ params }: Props) {
  const { slug } = await params;
  const page = getFeaturePage(slug);
  if (!page) notFound();

  return (
    <>
      {/* Hero */}
      <section className="container-x pb-14 pt-16 md:pb-20 md:pt-24">
        <Reveal>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-card px-3.5 py-1.5 text-[13px] font-medium text-primary-deep">
            <span aria-hidden="true" className="inline-block h-2 w-2 rounded-full bg-primary" />
            {page.name}
          </p>
          <h1 className="display-title max-w-3xl text-[clamp(32px,5vw,56px)] text-fg">
            {page.heroTitle[0]}
            <br />
            {page.heroTitle[1]}
          </h1>
          <p className="lede mt-6 max-w-2xl">{page.heroSub}</p>
          <div className="mt-8">
            <Button href="/courses" arrow>
              {page.heroCta}
            </Button>
          </div>
        </Reveal>
      </section>

      {/* Demo */}
      <section className="section-y bg-bg-soft">
        <div className="container-x">
          <Reveal>
            <VideoShell title={page.demoTitle} sub={page.demoSub} />
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="section-y">
        <div className="container-x space-y-16 md:space-y-24">
          {page.values.map((v, i) => (
            <Reveal key={v.title}>
              <div
                className={`grid items-center gap-10 lg:grid-cols-2 ${
                  i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div>
                  <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-primary">
                    0{i + 1}
                  </p>
                  <h2 className="mt-3 text-[clamp(24px,3vw,34px)] font-extrabold leading-snug text-fg">
                    {v.title}
                  </h2>
                  <p className="mt-4 text-[16px] leading-relaxed text-fg-soft">{v.desc}</p>
                  <ul className="mt-6 space-y-3">
                    {v.points.map((p) => (
                      <li key={p} className="flex items-start gap-2.5 text-[15px] text-fg-soft">
                        <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-faint">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                            <path
                              d="M6 12.5 10 16.5 18 8"
                              stroke="var(--primary-strong)"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7">
                    <Button href={v.href} variant="secondary">
                      {v.cta}
                    </Button>
                  </div>
                </div>

                <div
                  className="relative overflow-hidden rounded-[24px] border border-line bg-primary-faint p-8"
                  aria-hidden="true"
                >
                  <div className="rounded-[18px] bg-card p-6 shadow-sm">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-[12px] bg-primary text-[18px] text-white">
                        {i === 0 ? "📋" : i === 1 ? "💬" : "📊"}
                      </span>
                      <div>
                        <p className="text-[13px] font-semibold text-fg">{v.title}</p>
                        <p className="text-[11px] text-fg-mute">示意图</p>
                      </div>
                    </div>
                    <div className="mt-5 space-y-2.5">
                      <div className="h-2.5 w-[86%] rounded-full bg-primary-soft" />
                      <div className="h-2.5 w-[72%] rounded-full bg-primary-soft" />
                      <div className="h-2.5 w-[94%] rounded-full bg-primary-soft" />
                      <div className="h-2.5 w-[58%] rounded-full bg-accent-soft" />
                    </div>
                    <div className="mt-6 grid grid-cols-3 gap-2.5">
                      <div className="rounded-[10px] bg-bg-soft px-3 py-3 text-center">
                        <p className="text-[16px] font-bold text-primary-deep">
                          {i === 0 ? "12" : i === 1 ? "8" : "94%"}
                        </p>
                        <p className="text-[10px] text-fg-mute">{i === 0 ? "周计划" : i === 1 ? "语言" : "识别率"}</p>
                      </div>
                      <div className="rounded-[10px] bg-bg-soft px-3 py-3 text-center">
                        <p className="text-[16px] font-bold text-primary-deep">
                          {i === 0 ? "3×" : i === 1 ? "3" : "A3"}
                        </p>
                        <p className="text-[10px] text-fg-mute">{i === 0 ? "效率" : i === 1 ? "导师" : "排版"}</p>
                      </div>
                      <div className="rounded-[10px] bg-bg-soft px-3 py-3 text-center">
                        <p className="text-[16px] font-bold text-primary-deep">
                          {i === 0 ? "∞" : i === 1 ? "24/7" : "1 键"}
                        </p>
                        <p className="text-[10px] text-fg-mute">{i === 0 ? "复习" : i === 1 ? "在线" : "布置"}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="section-y bg-bg-soft">
        <div className="container-x">
          <Reveal>
            <SectionHeading title={page.faqTitle} />
            <div className="mx-auto max-w-3xl">
              <Accordion items={page.faq} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* End CTA */}
      <section className="section-y">
        <div className="container-x">
          <Reveal>
            <div className="rounded-[28px] border border-line bg-card px-8 py-14 text-center">
              <h2 className="section-title text-fg">{page.endTitle}</h2>
              <p className="lede mx-auto mt-4 max-w-xl">{page.endSub}</p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Button href="/courses" arrow>
                  开始使用
                </Button>
                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-1.5 px-4 py-3 text-[15px] font-semibold text-primary hover:text-primary-deep"
                >
                  看看订阅方案
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
