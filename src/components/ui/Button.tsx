import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-150 select-none";

const variants = {
  primary:
    "bg-primary-strong text-white hover:bg-primary-deep px-6 py-3 text-[15px] shadow-sm",
  secondary:
    "bg-primary-faint text-primary-deep hover:bg-primary-soft px-6 py-3 text-[15px] border border-line",
  ghost:
    "text-fg-soft hover:text-fg hover:bg-bg-soft px-4 py-2 text-[14px]",
  small:
    "bg-primary-strong text-white hover:bg-primary-deep px-4 py-2 text-[13px]",
  smallGhost:
    "bg-primary-faint text-primary-deep hover:bg-primary-soft px-4 py-2 text-[13px] border border-line",
};

type Variant = keyof typeof variants;

function isExternal(href: string): boolean {
  return /^https?:\/\//.test(href);
}

type CommonProps = {
  variant?: Variant;
  href?: string;
  children: ReactNode;
  className?: string;
  arrow?: boolean;
};

type ButtonProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children">;

type AnchorProps = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children" | "href">;

export function Button(props: ButtonProps | AnchorProps) {
  const {
    variant = "primary",
    href,
    children,
    className,
    arrow = false,
    ...rest
  } = props as CommonProps & Record<string, unknown>;

  const cls = cn(base, variants[variant], className);
  const content = (
    <>
      {children}
      {arrow ? <span aria-hidden="true">→</span> : null}
    </>
  );

  if (href && isExternal(href)) {
    return (
      <a
        className={cls}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {content}
      </a>
    );
  }

  if (href) {
    return (
      <Link
        className={cls}
        href={href}
        {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type="button"
      className={cls}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {content}
    </button>
  );
}
