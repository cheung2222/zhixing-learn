import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-primary">404</p>
      <h1 className="mt-3 text-[clamp(28px,4vw,42px)] font-extrabold text-fg">
        页面未找到
      </h1>
      <p className="mt-4 max-w-md text-[16px] leading-relaxed text-fg-soft">
        抱歉，您访问的页面不存在或已被移动。可以从首页重新开始，或直接去课程库看看。
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button href="/" arrow>
          返回首页
        </Button>
        <Link
          href="/courses"
          className="inline-flex items-center gap-1.5 px-4 py-3 text-[15px] font-semibold text-primary hover:text-primary-deep"
        >
          浏览课程
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
