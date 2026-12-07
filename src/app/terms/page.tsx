import type { Metadata } from "next";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "服务条款",
  description: `${site.name}服务条款：使用规则、订阅与退款、知识产权与免责声明。`,
};

export default function TermsPage() {
  return (
    <section className="container-x section-y">
      <Reveal>
        <article className="mx-auto max-w-3xl">
          <h1 className="display-title text-[clamp(28px,3.5vw,40px)] text-fg">服务条款</h1>
          <p className="mt-3 text-[13px] text-fg-mute">最近更新：2026 年 12 月 1 日 · 示例文本，上线前需法务审核</p>

          <div className="mt-10 space-y-8 text-[16px] leading-[1.9] text-fg-soft">
            <section>
              <h2 className="text-[20px] font-bold text-fg">一、服务说明</h2>
              <p className="mt-3">
                {site.name} 提供在线学习、AI 辅导、教学辅助与桌面端工具。
                具体功能以实际产品界面为准；我们可能对功能进行升级或调整。
              </p>
            </section>
            <section>
              <h2 className="text-[20px] font-bold text-fg">二、账号与使用规范</h2>
              <p className="mt-3">
                你应保管好账号凭据，不得利用服务从事违法违规活动，不得干扰系统正常运行，
                不得批量抓取或转售内容。违反规范的，我们有权限制或终止服务。
              </p>
            </section>
            <section>
              <h2 className="text-[20px] font-bold text-fg">三、订阅、额度与退款</h2>
              <p className="mt-3">
                付费订阅按月/按年计费，可随时取消，当期权益保留至周期结束。
                AI 额度按实际用量计，可单独充值。具体退款规则以购买页说明与适用法律为准。
              </p>
            </section>
            <section>
              <h2 className="text-[20px] font-bold text-fg">四、知识产权</h2>
              <p className="mt-3">
                产品中的软件、界面与品牌标识归我们或权利人所有。
                你上传的内容归你所有，你授予我们为提供服务所必需的使用许可。
              </p>
            </section>
            <section>
              <h2 className="text-[20px] font-bold text-fg">五、免责声明</h2>
              <p className="mt-3">
                AI 生成内容可能存在错误，学习与教学决策请以老师、教材与你的判断为准。
                在法律允许的范围内，我们对间接损失不承担责任。
              </p>
            </section>
          </div>
        </article>
      </Reveal>
    </section>
  );
}
