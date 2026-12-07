import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "关于我们",
  description: `了解${site.name}：我们为什么做教育 AI Agent 学习平台，以及我们坚持的原则。`,
};

export default function AboutPage() {
  return (
    <section className="container-x section-y">
      <Reveal>
        <div className="mx-auto max-w-3xl">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-card px-3.5 py-1.5 text-[13px] font-medium text-primary-deep">
            <span aria-hidden="true" className="inline-block h-2 w-2 rounded-full bg-primary" />
            关于
          </p>
          <h1 className="display-title text-[clamp(30px,4.5vw,48px)] text-fg">
            让每个学习者，
            <br />
            都有一套自己的学法
          </h1>
          <p className="lede mt-6">
            {site.name}（{site.nameEn}）是一个教育 AI Agent 学习平台。我们相信：学习工具不该只给答案，而该帮人形成自己的学习闭环——规划、学习、练习、检测、复习，一步一步走到「会」。
          </p>
        </div>
      </Reveal>

      <Reveal>
        <div className="mx-auto mt-12 grid max-w-4xl gap-5 md:grid-cols-3">
          {[
            {
              t: "以学会为目标",
              d: "不以使用时长论英雄。我们更在意掌握度曲线有没有往上走。",
            },
            {
              t: "差异值得尊重",
              d: "同一个班，每个人的错法不同。产品应该适配差异，而不是抹平差异。",
            },
            {
              t: "数据与边界",
              d: "本机文件不出本机；学习数据用于改进学习本身，默认不作他用。",
            },
          ].map((x) => (
            <div key={x.t} className="rounded-[20px] border border-line bg-card p-6">
              <h2 className="text-[17px] font-bold text-fg">{x.t}</h2>
              <p className="mt-2 text-[14px] leading-relaxed text-fg-soft">{x.d}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal>
        <div className="mx-auto mt-12 max-w-3xl rounded-[24px] border border-line bg-bg-soft p-8">
          <h2 className="text-[20px] font-bold text-fg">联系与合作</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-fg-soft">
            教育机构合作、内容共建、媒体沟通，欢迎发邮件至
            <span className="mx-1 font-medium text-primary">hello@zhixing-learn.example.com</span>
            （示例邮箱，上线前替换）。
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/pricing" arrow>
              查看订阅
            </Button>
            <Button href="/docs" variant="secondary">
              阅读文档
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
