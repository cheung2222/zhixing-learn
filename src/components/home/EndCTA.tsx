import { homeCopy } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function EndCTA() {
  const { end } = homeCopy;
  return (
    <section className="section-y">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] bg-primary-strong px-8 py-16 text-center text-white md:px-16 md:py-20">
            {/* decorative doodles */}
            <svg
              className="pointer-events-none absolute left-8 top-8 opacity-30"
              width="48"
              height="48"
              viewBox="0 0 48 48"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M8 30c8-16 18-22 32-24-4 14-12 22-32 24Z"
                stroke="white"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
            </svg>
            <svg
              className="pointer-events-none absolute bottom-10 right-10 opacity-30"
              width="36"
              height="36"
              viewBox="0 0 36 36"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M18 4l3 9 9 3-9 3-3 9-3-9-9-3 9-3 3-9Z"
                stroke="white"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>

            <h2 className="section-title text-white">{end.title}</h2>
            <p className="mx-auto mt-4 max-w-xl text-[16px] leading-relaxed text-white/85 md:text-[18px]">
              {end.sub}
            </p>
            <div className="mt-8">
              <Button
                href={end.href}
                className="!bg-white !text-primary-deep hover:!bg-primary-faint"
              >
                {end.cta}
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
