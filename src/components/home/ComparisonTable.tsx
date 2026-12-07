import { homeCopy } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="var(--primary)" opacity="0.18" />
      <path
        d="M7.5 12.5 10.5 15.5 16.5 9"
        stroke="var(--primary-strong)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ComparisonTable() {
  const { compare } = homeCopy;

  return (
    <section className="section-y bg-bg-soft">
      <div className="container-x">
        <Reveal>
          <SectionHeading title={compare.title} sub={compare.sub} />
        </Reveal>

        {/* Desktop table */}
        <Reveal delay={60}>
          <div className="hidden overflow-hidden rounded-[22px] border border-line bg-card lg:block">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-line">
                  <th className="w-[18%] px-6 py-5 text-[13px] font-semibold uppercase tracking-wide text-fg-mute">
                    对比维度
                  </th>
                  {compare.columns.map((col, i) => (
                    <th
                      key={col}
                      className={`px-6 py-5 text-[15px] font-bold ${
                        i === 0 ? "bg-primary-faint text-primary-deep" : "text-fg"
                      }`}
                    >
                      {i === 0 ? (
                        <span className="inline-flex items-center gap-2">
                          <span aria-hidden="true" className="inline-block h-2 w-2 rounded-full bg-primary" />
                          {col}
                        </span>
                      ) : (
                        col
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {compare.rows.map((row) => (
                  <tr key={row.dim} className="border-b border-line last:border-b-0">
                    <th scope="row" className="px-6 py-5 text-[15px] font-semibold text-fg">
                      {row.dim}
                    </th>
                    {row.cells.map((cell, i) => (
                      <td
                        key={i}
                        className={`px-6 py-5 text-[14px] leading-relaxed ${
                          i === 0
                            ? "bg-primary-faint font-medium text-primary-deep"
                            : "text-fg-soft"
                        }`}
                      >
                        {i === 0 ? (
                          <span className="flex items-start gap-2">
                            <span className="mt-0.5 shrink-0">
                              <CheckIcon />
                            </span>
                            {cell}
                          </span>
                        ) : (
                          cell
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        {/* Mobile: grouped cards, no horizontal scroll */}
        <div className="space-y-4 lg:hidden">
          {compare.rows.map((row, idx) => (
            <Reveal key={row.dim} delay={(idx % 5) * 40}>
              <div className="rounded-[20px] border border-line bg-card p-5">
                <h3 className="text-[15px] font-bold text-fg">{row.dim}</h3>
                <ul className="mt-3 space-y-2.5">
                  {row.cells.map((cell, i) => (
                    <li
                      key={i}
                      className={`rounded-[12px] px-3.5 py-2.5 text-[13px] leading-relaxed ${
                        i === 0
                          ? "bg-primary-faint font-medium text-primary-deep"
                          : "bg-bg-soft text-fg-soft"
                      }`}
                    >
                      <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wide opacity-70">
                        {compare.columns[i]}
                      </span>
                      {cell}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 text-center text-[12px] text-fg-mute">{compare.note}</p>
      </div>
    </section>
  );
}
