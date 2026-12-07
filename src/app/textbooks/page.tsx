import type { Metadata } from "next";
import { ResourceListPage } from "@/components/resource/ResourceViews";
import { getResourcesByKind } from "@/data/resources";

export const metadata: Metadata = {
  title: "教材",
  description: "知行学教材库：分节讲义与可打印教材，配套互动演示与练习。",
};

export default function TextbooksPage() {
  return (
    <ResourceListPage
      kind="textbook"
      title="教材"
      sub="分节讲义与可打印教材，每一节都配套互动演示与练习。"
      items={getResourcesByKind("textbook")}
    />
  );
}
