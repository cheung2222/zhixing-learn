import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ResourceDetail } from "@/components/resource/ResourceViews";
import { getResourcesByKind } from "@/data/resources";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getResourcesByKind("article").map((r) => ({ slug: r.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getResourcesByKind("article").find((r) => r.id === slug);
  return { title: item ? item.title : "文章", description: item?.summary };
}

export default async function ArticleDetailPage({ params }: Props) {
  const { slug } = await params;
  const item = getResourcesByKind("article").find((r) => r.id === slug);
  if (!item) notFound();
  return <ResourceDetail resource={item} />;
}
