import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ResourceDetail } from "@/components/resource/ResourceViews";
import { getResourcesByKind } from "@/data/resources";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return getResourcesByKind("video").map((r) => ({ id: r.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const item = getResourcesByKind("video").find((r) => r.id === id);
  return { title: item ? item.title : "视频", description: item?.summary };
}

export default async function VideoDetailPage({ params }: Props) {
  const { id } = await params;
  const item = getResourcesByKind("video").find((r) => r.id === id);
  if (!item) notFound();
  return <ResourceDetail resource={item} />;
}
