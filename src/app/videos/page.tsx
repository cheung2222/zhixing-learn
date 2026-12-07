import type { Metadata } from "next";
import { ResourceListPage } from "@/components/resource/ResourceViews";
import { getResourcesByKind } from "@/data/resources";

export const metadata: Metadata = {
  title: "视频",
  description: "知行学视频库：短讲解、动画演示与方法课，按知识点组织。",
};

export default function VideosPage() {
  return (
    <ResourceListPage
      kind="video"
      title="视频"
      sub="短讲解、动画演示与方法课，按知识点组织，方便按需回看。"
      items={getResourcesByKind("video")}
    />
  );
}
