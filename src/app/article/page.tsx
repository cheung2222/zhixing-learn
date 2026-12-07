import type { Metadata } from "next";
import { ResourceListPage } from "@/components/resource/ResourceViews";
import { getResourcesByKind } from "@/data/resources";

export const metadata: Metadata = {
  title: "文章",
  description: "知行学文章库：学习方法、学科导读与考前提分策略。",
};

export default function ArticlesPage() {
  return (
    <ResourceListPage
      kind="article"
      title="文章"
      sub="学习方法、学科导读与考前提分策略。短文，解决一个具体问题。"
      items={getResourcesByKind("article")}
    />
  );
}
