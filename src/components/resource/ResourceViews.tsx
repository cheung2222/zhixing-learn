import Link from "next/link";
import type { Resource, ResourceKind } from "@/types";
import { resourceKindLabels } from "@/data/resources";

export function ResourceCard({ resource }: { resource: Resource }) {
  const meta = resourceKindLabels[resource.kind];
  const href =
    resource.kind === "textbook"
      ? `/textbooks/${resource.id}/main`
      : resource.kind === "video"
        ? `/videos/${resource.id}`
        : resource.kind === "interactive"
          ? `/interactives/${resource.id}`
          : `/article/${resource.id}`;

  return (
    <Link
      href={href}
      className="hover-lift group flex h-full flex-col overflow-hidden rounded-[18px] border border-line bg-card"
    >
      <div
        className="subject-tile flex h-28 items-center justify-center"
        style={
          {
            "--tile-a":
              resource.kind === "video"
                ? "#0e7490"
                : resource.kind === "interactive"
                  ? "#4338ca"
                  : resource.kind === "article"
                    ? "#b45309"
                    : "#0f766e",
            "--tile-b":
              resource.kind === "video"
                ? "#164e63"
                : resource.kind === "interactive"
                  ? "#312e81"
                  : resource.kind === "article"
                    ? "#78350f"
                    : "#134e4a",
          } as React.CSSProperties
        }
      >
        <span className="text-[12px] font-semibold uppercase tracking-[0.18em] text-white/90">
          {meta.zh}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-[15px] font-semibold leading-snug text-fg transition-colors group-hover:text-primary">
          {resource.title}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-fg-mute">
          {resource.summary}
        </p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-3">
          {resource.tags.slice(0, 3).map((t) => (
            <span
              key={t}
              className="rounded-full bg-bg-soft px-2 py-0.5 text-[11px] text-fg-mute"
            >
              {t}
            </span>
          ))}
          {resource.duration ? (
            <span className="rounded-full bg-primary-faint px-2 py-0.5 text-[11px] text-primary-deep">
              {resource.duration}
            </span>
          ) : null}
        </div>
      </div>
    </Link>
  );
}

export function ResourceListPage({
  kind,
  title,
  sub,
  items,
}: {
  kind: ResourceKind;
  title: string;
  sub: string;
  items: Resource[];
}) {
  return (
    <section className="container-x section-y">
      <div className="mx-auto max-w-3xl text-center">
        <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-card px-3.5 py-1.5 text-[13px] font-medium text-primary-deep">
          <span aria-hidden="true" className="inline-block h-2 w-2 rounded-full bg-primary" />
          {resourceKindLabels[kind].zh}
        </p>
        <h1 className="display-title text-[clamp(30px,4.5vw,48px)] text-fg">{title}</h1>
        <p className="lede mt-5">{sub}</p>
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((r) => (
          <ResourceCard key={r.id} resource={r} />
        ))}
      </div>
    </section>
  );
}

export function ResourceDetail({
  resource,
  children,
}: {
  resource: Resource;
  children?: React.ReactNode;
}) {
  return (
    <section className="container-x section-y">
      <nav className="mb-6 text-[13px] text-fg-mute" aria-label="面包屑">
        <Link href="/" className="hover:text-primary">
          首页
        </Link>
        <span className="mx-1.5">/</span>
        <Link href={resourceKindLabels[resource.kind].path} className="hover:text-primary">
          {resourceKindLabels[resource.kind].zh}
        </Link>
        <span className="mx-1.5">/</span>
        <span className="text-fg">{resource.title}</span>
      </nav>

      <article className="mx-auto max-w-3xl">
        <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-primary">
          {resourceKindLabels[resource.kind].zh}
          {resource.duration ? ` · ${resource.duration}` : ""}
        </p>
        <h1 className="mt-2 text-[clamp(28px,3.5vw,40px)] font-extrabold leading-snug text-fg">
          {resource.title}
        </h1>
        <p className="lede mt-4">{resource.summary}</p>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {resource.tags.map((t) => (
            <span key={t} className="rounded-full bg-bg-soft px-2.5 py-1 text-[12px] text-fg-mute">
              {t}
            </span>
          ))}
        </div>

        {children ?? (
          <div className="mt-10 space-y-5">
            {resource.body?.map((p, i) => (
              <p key={i} className="text-[16px] leading-[1.9] text-fg-soft">
                {p}
              </p>
            ))}
          </div>
        )}
      </article>
    </section>
  );
}
