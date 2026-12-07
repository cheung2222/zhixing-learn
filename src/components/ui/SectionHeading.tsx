import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  title,
  sub,
  align = "center",
  children,
  className,
}: {
  title: string;
  sub?: string;
  align?: "center" | "left";
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mb-10 md:mb-14",
        align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl",
        className
      )}
    >
      <h2 className="section-title text-fg">{title}</h2>
      {sub ? <p className="lede mt-4">{sub}</p> : null}
      {children}
    </div>
  );
}
