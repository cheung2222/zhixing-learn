import type { Metadata } from "next";
import { ResourceListPage } from "@/components/resource/ResourceViews";
import { getResourcesByKind } from "@/data/resources";

export const metadata: Metadata = {
  title: "互动演示",
  description: "知行学互动演示库：可拖动、可操作的实验与可视化，把抽象概念玩明白。",
};

export default function InteractivesPage() {
  return (
    <ResourceListPage
      kind="interactive"
      title="互动演示"
      sub="可拖动、可操作的实验与可视化。动手一遍，比读三遍定义更牢。"
      items={getResourcesByKind("interactive")}
    />
  );
}
