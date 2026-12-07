import { homeCopy } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

function HeroArt() {
  return (
    <svg
      viewBox="0 0 520 420"
      className="h-auto w-full"
      role="img"
      aria-label="学习场景插画：学生在 AI 学习伙伴陪伴下学习"
    >
      <defs>
        <linearGradient id="tile" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--primary-soft)" />
          <stop offset="100%" stopColor="var(--primary-faint)" />
        </linearGradient>
      </defs>
      {/* background tile */}
      <rect x="24" y="28" width="472" height="364" rx="36" fill="url(#tile)" />
      {/* desk */}
      <rect x="80" y="286" width="360" height="18" rx="9" fill="var(--primary-strong)" opacity="0.35" />
      <rect x="110" y="304" width="16" height="56" rx="6" fill="var(--primary-strong)" opacity="0.28" />
      <rect x="394" y="304" width="16" height="56" rx="6" fill="var(--primary-strong)" opacity="0.28" />
      {/* monitor */}
      <rect x="176" y="132" width="168" height="118" rx="16" fill="var(--card)" stroke="var(--primary-strong)" strokeWidth="3" />
      <rect x="196" y="152" width="84" height="10" rx="5" fill="var(--primary)" opacity="0.9" />
      <rect x="196" y="172" width="120" height="8" rx="4" fill="var(--primary)" opacity="0.35" />
      <rect x="196" y="188" width="104" height="8" rx="4" fill="var(--primary)" opacity="0.35" />
      <rect x="196" y="204" width="64" height="8" rx="4" fill="var(--accent)" opacity="0.85" />
      <rect x="236" y="250" width="48" height="12" rx="4" fill="var(--primary-strong)" opacity="0.5" />
      <rect x="212" y="262" width="96" height="10" rx="5" fill="var(--primary-strong)" opacity="0.3" />
      {/* person */}
      <circle cx="140" cy="212" r="26" fill="var(--primary-strong)" />
      <path d="M108 286c4-32 18-48 32-48s28 16 32 48" fill="var(--primary-strong)" />
      <rect x="118" y="248" width="44" height="30" rx="12" fill="var(--card)" opacity="0.25" />
      {/* plant */}
      <rect x="420" y="250" width="26" height="36" rx="8" fill="var(--primary-strong)" opacity="0.55" />
      <path d="M433 250c-2-22-16-32-24-34 4 14 10 24 24 34Z" fill="var(--primary)" />
      <path d="M433 250c2-20 14-30 24-32-4 12-10 22-24 32Z" fill="var(--primary)" opacity="0.75" />
      {/* floating mini card */}
      <rect x="342" y="72" width="112" height="64" rx="16" fill="var(--card)" stroke="var(--line)" strokeWidth="2" />
      <circle cx="364" cy="96" r="10" fill="var(--accent)" />
      <rect x="382" y="88" width="52" height="8" rx="4" fill="var(--line)" />
      <rect x="382" y="104" width="36" height="8" rx="4" fill="var(--line)" />
      {/* sparkles */}
      <path d="M74 88l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="var(--accent)" />
      <path d="M458 178l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="var(--accent)" opacity="0.8" />
      {/* hand-drawn arrow pointing to person */}
      <path
        d="M300 320c20 8 40 6 56-8"
        stroke="var(--primary-deep)"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        opacity="0.55"
      />
      <path
        d="M348 302l10 10-14 2"
        stroke="var(--primary-deep)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        opacity="0.55"
      />
    </svg>
  );
}

export function Hero() {
  const { hero } = homeCopy;
  return (
    <section className="relative overflow-hidden">
      <div className="container-x grid items-center gap-12 pb-16 pt-14 md:pb-24 md:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <Reveal>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-card px-3.5 py-1.5 text-[13px] font-medium text-fg-soft">
            <span aria-hidden="true" className="inline-block h-2 w-2 rounded-full bg-primary" />
            教育 AI Agent 学习平台
          </p>

          <h1 className="display-title text-[clamp(36px,6vw,68px)] text-fg">
            {hero.titleLine1}
            <br />
            陪你一路
            <span className="underline-doodle">{hero.underline}</span>
          </h1>

          <p className="lede mt-6 max-w-xl">{hero.sub}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href={hero.primaryHref} arrow>
              {hero.primaryCta}
            </Button>
            <Button href={hero.secondaryHref} variant="secondary">
              {hero.secondaryCta}
            </Button>
          </div>

          {/* hand-drawn arrow */}
          <svg
            className="mt-6 hidden md:block"
            width="150"
            height="42"
            viewBox="0 0 150 42"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M8 8c28 22 62 28 104 18"
              stroke="var(--accent)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M100 16l14 10-16 6"
              stroke="var(--accent)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Reveal>

        <Reveal delay={80} className="relative">
          <div className="relative mx-auto max-w-[520px]">
            <HeroArt />

            {/* floating bubbles */}
            <div className="pointer-events-none absolute -left-2 top-6 rotate-[-6deg] rounded-[16px] border border-line bg-card px-3.5 py-2.5 shadow-sm md:-left-6">
              <p className="flex items-center gap-2 text-[12px] font-medium text-fg md:text-[13px]">
                <span aria-hidden="true">{hero.bubbles[0].icon}</span>
                {hero.bubbles[0].text}
              </p>
            </div>
            <div className="pointer-events-none absolute -right-1 top-24 rotate-[5deg] rounded-[16px] border border-line bg-card px-3.5 py-2.5 shadow-sm md:-right-4">
              <p className="flex items-center gap-2 text-[12px] font-medium text-fg md:text-[13px]">
                <span aria-hidden="true">{hero.bubbles[1].icon}</span>
                {hero.bubbles[1].text}
              </p>
            </div>
            <div className="pointer-events-none absolute bottom-8 left-6 rotate-[3deg] rounded-[16px] border border-line bg-card px-3.5 py-2.5 shadow-sm">
              <p className="flex items-center gap-2 text-[12px] font-medium text-fg md:text-[13px]">
                <span aria-hidden="true">{hero.bubbles[2].icon}</span>
                {hero.bubbles[2].text}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
