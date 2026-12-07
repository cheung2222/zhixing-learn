import Link from "next/link";
import { beian, footerColumns, site } from "@/data/site";

const copyrightYear = 2026;

export function Footer() {
  return (
    <footer className="border-t border-line bg-bg-soft">
      <div className="container-x py-14">
        <div className="grid gap-10 md:grid-cols-[1.2fr_2fr]">
          <div>
            <div className="flex items-center gap-2.5">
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
                  <path
                    d="M8 17c2-3 4-5 8-7"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <div>
                <p className="text-[17px] font-extrabold text-fg">{site.name}</p>
                <p className="text-[12px] text-fg-mute">{site.tagline}</p>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-fg-soft">
              {site.description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {footerColumns.map((col) => (
              <div key={col.title}>
                <p className="text-[13px] font-semibold text-fg">{col.title}</p>
                <ul className="mt-3 space-y-2">
                  {col.links.map((link) => (
                    <li key={link.href + link.label}>
                      <Link
                        href={link.href}
                        className="text-[14px] text-fg-soft transition-colors hover:text-primary"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-[12px] text-fg-mute md:flex-row md:items-center md:justify-between">
          <p>
            © {copyrightYear} {site.name} · {site.nameEn}
          </p>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <a
              href={beian.icpHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary"
            >
              {beian.icp}
            </a>
            <a
              href={beian.policeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary"
            >
              {beian.police}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
