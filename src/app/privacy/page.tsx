import type { Metadata } from "next";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "隐私政策",
  description: `${site.name}隐私政策：我们收集什么、如何使用、如何保护你的数据。`,
};

export default function PrivacyPage() {
  return (
    <section className="container-x section-y">
      <Reveal>
        <article className="mx-auto max-w-3xl">
          <h1 className="display-title text-[clamp(28px,3.5vw,40px)] text-fg">隐私政策</h1>
          <p className="mt-3 text-[13px] text-fg-mute">最近更新：2026 年 12 月 1 日 · 示例文本，上线前需法务审核</p>

          <div className="mt-10 space-y-8 text-[16px] leading-[1.9] text-fg-soft">
            <section>
              <h2 className="text-[20px] font-bold text-fg">一、我们收集的信息</h2>
              <p className="mt-3">
                为提供学习服务，我们可能收集：账号信息（邮箱或手机号）、学习行为数据（计划、练习、掌握度）、
                你主动上传的内容（提问、作业照片），以及基础的设备与日志信息用于安全与稳定性。
              </p>
            </section>
            <section>
              <h2 className="text-[20px] font-bold text-fg">二、信息如何被使用</h2>
              <p className="mt-3">
                仅用于：提供与改进学习功能（如生成计划、批改、推荐复习）、保障账号与服务安全、
                在获得同意的前提下发送产品通知。我们不会出售你的个人信息。
              </p>
            </section>
            <section>
              <h2 className="text-[20px] font-bold text-fg">三、本机文件与桌面端</h2>
              <p className="mt-3">
                桌面端在你授权后可读写本机文件。默认情况下，这些文件的内容仅在本机处理，不上传服务器；
                仅当你主动使用需要云端能力的功能时，才会按最小必要范围传输。
              </p>
            </section>
            <section>
              <h2 className="text-[20px] font-bold text-fg">四、你的权利</h2>
              <p className="mt-3">
                你可以访问、更正或删除个人数据，导出学习记录，撤回授权，并注销账号。
                如需协助，请联系 privacy@zhixing-learn.example.com（示例邮箱）。
              </p>
            </section>
            <section>
              <h2 className="text-[20px] font-bold text-fg">五、未成年人保护</h2>
              <p className="mt-3">
                若用户为未成年人，建议在监护人指导下使用。我们对未成年人数据采取更严格的最小化处理原则。
              </p>
            </section>
          </div>
        </article>
      </Reveal>
    </section>
  );
}
