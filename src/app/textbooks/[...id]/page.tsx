import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ResourceDetail } from "@/components/resource/ResourceViews";
import { getResourcesByKind } from "@/data/resources";

type Props = { params: Promise<{ id: string[] }> };

export function generateStaticParams() {
  return getResourcesByKind("textbook").map((r) => ({ id: [r.id, "main"] }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const joined = id.join("/");
  const item = getResourcesByKind("textbook").find((r) => r.id === id[0] || r.id === joined);
  return { title: item ? item.title : "教材", description: item?.summary };
}

export default async function TextbookDetailPage({ params }: Props) {
  const { id } = await params;
  const item = getResourcesByKind("textbook").find(
    (r) => r.id === id[0] || r.id === id.join("/")
  );
  if (!item) notFound();
  return <ResourceDetail resource={item} />;
}
