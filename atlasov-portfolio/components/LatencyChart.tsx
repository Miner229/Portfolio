import type { Lang } from "@/data/i18n";
import { ui } from "@/data/ui";

// The verified figures for the operator platform, drawn to scale.
const MAX = 700;
const BEFORE = [500, 700] as const;
const AFTER = [150, 220] as const;
const TICKS = [0, 200, 400, 600];

const pct = (ms: number) => `${(ms / MAX) * 100}%`;
const box = ([from, to]: readonly [number, number]) => ({ left: pct(from), width: pct(to - from) });

export default function LatencyChart({ lang }: { lang: Lang }) {
  const t = ui[lang].chart;
  const rows = [
    { key: "before", label: t.before, range: BEFORE, bar: "bg-soft/70" },
    { key: "after", label: t.after, range: AFTER, bar: "bg-signal range-after" },
  ];
  return (
    <figure className="m-0 rounded-lg bg-deep p-5 sm:p-7">
      <figcaption className="text-lg font-semibold">{t.title}</figcaption>
      <dl className="mt-4 space-y-4">
        {rows.map((r) => (
          <div key={r.key}>
            <div className="mb-1.5 flex items-baseline justify-between gap-4">
              <dt className="text-soft">{r.label}</dt>
              <dd className="display whitespace-nowrap text-[1.9rem] sm:text-[2.25rem]">
                {r.range[0]}–{r.range[1]} {t.unit}
              </dd>
            </div>
            <dd aria-hidden="true" className="relative h-3.5 rounded bg-white/10">
              <span
                className={`absolute inset-y-0 rounded ${r.bar}`}
                style={box(r.range)}
              />
            </dd>
          </div>
        ))}
      </dl>
      <div aria-hidden="true" className="relative mt-2 h-5 text-[0.8rem] text-soft">
        {TICKS.map((v) => (
          <span key={v} className="absolute top-0 whitespace-nowrap" style={{ left: pct(v), transform: v ? "translateX(-50%)" : undefined }}>
            {v}
            {v === 600 ? ` ${t.unit}` : ""}
          </span>
        ))}
      </div>
      <p className="mt-4 text-[0.95rem] text-soft">{t.note}</p>
    </figure>
  );
}
