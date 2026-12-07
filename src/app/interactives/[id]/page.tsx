import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ResourceDetail } from "@/components/resource/ResourceViews";
import { getResourcesByKind } from "@/data/resources";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return getResourcesByKind("interactive").map((r) => ({ id: r.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const item = getResourcesByKind("interactive").find((r) => r.id === id);
  return { title: item ? item.title : "互动演示", description: item?.summary };
}

export default async function InteractiveDetailPage({ params }: Props) {
  const { id } = await params;
  const item = getResourcesByKind("interactive").find((r) => r.id === id);
  if (!item) notFound();
  return (
    <ResourceDetail resource={item}>
      <div className="mt-10">
        <div className="aspect-video w-full rounded-[18px] border border-line bg-primary-faint p-6">
          <div className="flex h-full flex-col items-center justify-center gap-3 rounded-[12px] border border-dashed border-primary-strong/40 bg-card">
            <p className="text-[15px] font-semibold text-fg">互动演示区域</p>
            <p className="max-w-sm text-center text-[13px] leading-relaxed text-fg-mute">
              此处嵌入可操作的实验与可视化组件（拖动滑杆、点击步骤、即时重算）。
              示例数据环境中以占位展示。
            </p>
          </div>
        </div>
        <div className="mt-8 space-y-5">
          {item.body?.map((p, i) => (
            <p key={i} className="text-[16px] leading-[1.9] text-fg-soft">
              {p}
            </p>
          ))}
        </div>
      </div>
    </ResourceDetail>
  );
}
