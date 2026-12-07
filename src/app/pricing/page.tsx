import type { Metadata } from "next";
import { PricingCards } from "@/components/pricing/PricingCards";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "订阅方案",
  description:
    "知行学定价一览：核心功能永久免费，Pro 解锁语伴导师与更高 AI 额度。支持按月 / 按年，年付省 20%。",
};

export default function PricingPage() {
  return (
    <section className="container-x section-y">
      <Reveal>
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-card px-3.5 py-1.5 text-[13px] font-medium text-primary-deep">
            <span aria-hidden="true" className="inline-block h-2 w-2 rounded-full bg-primary" />
            订阅
          </p>
          <h1 className="display-title text-[clamp(32px,5vw,52px)] text-fg">
            明码标价，
            <span className="underline-doodle">核心功能免费</span>
          </h1>
          <p className="lede mt-5">
            先用免费版把学习闭环跑起来。需要双语导师、更高 AI 额度与班级管理时，再考虑升级。
          </p>
        </div>
      </Reveal>

      <div className="mt-12">
        <PricingCards />
      </div>
    </section>
  );
}
