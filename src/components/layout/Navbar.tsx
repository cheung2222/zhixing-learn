"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navItems, site } from "@/data/site";
import { cn } from "@/lib/utils";

function ThemeToggle() {
  const [dark, setDark] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setDark(isDark);
    setReady(true);
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      /* ignore */
    }
  }

  return (
    <button
      type="button"
      aria-label={dark ? "切换到浅色主题" : "切换到深色主题"}
      onClick={toggle}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-fg-soft transition-colors hover:bg-bg-soft hover:text-fg"
    >
      {ready ? (
        dark ? (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
            <path
              d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        ) : (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
        )
      ) : (
        <span className="h-4 w-4 rounded-full border border-line" />
      )}
    </button>
  );
}

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <span
        aria-hidden="true"
        className="inline-flex h-9 w-9 items-center justify-center rounded-[12px] bg-primary-strong text-white"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path
            d="M5 17c3-8 6-11 14-12-2 7-5 11-14 12Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M8 17c2-3 4-5 8-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </span>
      <span className="text-[18px] font-extrabold tracking-tight text-fg">
        {site.name}
      </span>
    </Link>
  );
}

export function Navbar() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  // 兼容 GitHub Pages 子路径部署（basePath=/zhixing-learn）与 trailingSlash：
  // 去掉 basePath 前缀与尾斜杠后再比较，保证高亮逻辑两种构建模式下都正确
  const pathname =
    usePathname()
      .replace(/^\/zhixing-learn(?=\/|$)/, "")
      .replace(/(.)\/$/, "$1") || "/";

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-bg/85 backdrop-blur-md">
      <div className="container-x flex h-16 items-center justify-between gap-3">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="主导航">
          {navItems.map((item) => {
            if (item.children) {
              const isOpen = openMenu === item.label;
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenMenu(item.label)}
                  onMouseLeave={() => setOpenMenu(null)}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    className={cn(
                      "flex items-center gap-1 rounded-full px-4 py-2 text-[14px] font-medium transition-colors",
                      isOpen ? "bg-primary-faint text-primary-deep" : "text-fg-soft hover:bg-bg-soft hover:text-fg"
                    )}
                  >
                    {item.label}
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                      <path d="M3 4.5 6 7.5 9 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                  </button>
                  {isOpen ? (
                    <div className="absolute left-0 top-full w-48 rounded-[16px] border border-line bg-card p-2 shadow-lg">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block rounded-[10px] px-3 py-2 text-[14px] text-fg-soft hover:bg-primary-faint hover:text-primary-deep"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              );
            }

            const active = pathname === item.href;
            return (
              <Link
                key={item.label}
                href={item.href!}
                className={cn(
                  "rounded-full px-4 py-2 text-[14px] font-medium transition-colors",
                  active
                    ? "bg-primary-faint text-primary-deep"
                    : "text-fg-soft hover:bg-bg-soft hover:text-fg"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/pricing"
            className="hidden rounded-full bg-primary-strong px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-primary-deep sm:inline-flex"
          >
            登录
          </Link>
          <button
            type="button"
            aria-label="打开菜单"
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-fg lg:hidden"
            onClick={() => setMobileOpen((v) => !v)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              {mobileOpen ? (
                <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="border-t border-line bg-bg lg:hidden">
          <nav className="container-x flex flex-col gap-1 py-4" aria-label="移动导航">
            {navItems.map((item) => (
              <div key={item.label}>
                {item.children ? (
                  <>
                    <p className="px-2 pt-3 text-[12px] font-semibold uppercase tracking-wide text-fg-mute">
                      {item.label}
                    </p>
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block rounded-[10px] px-3 py-2.5 text-[15px] text-fg-soft hover:bg-bg-soft"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </>
                ) : (
                  <Link
                    href={item.href!}
                    className="block rounded-[10px] px-3 py-2.5 text-[15px] font-medium text-fg hover:bg-bg-soft"
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
            <Link
              href="/pricing"
              className="mt-3 rounded-full bg-primary-strong px-5 py-3 text-center text-[15px] font-semibold text-white"
            >
              登录 / 注册
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
