import { Fragment } from "react";
import type { Lang } from "@/data/i18n";
import type { Diagram as DiagramData } from "@/data/projects";
import { ui } from "@/data/ui";

const own = "bg-field text-white";
const external = "border-2 border-field bg-paper text-ink";

function Connector({ label, directed }: { label?: string; directed?: boolean }) {
  return (
    <div className="flex flex-col items-center py-1.5 text-field">
      <span aria-hidden="true" className={`w-0.5 bg-current ${label || directed ? "h-3" : "h-5"}`} />
      {label && <p className="px-2 py-1 text-center text-[0.875rem] leading-snug text-muted">{label}</p>}
      {(label || directed) && <span aria-hidden="true" className="h-3 w-0.5 bg-current" />}
      {directed && (
        <svg aria-hidden="true" width="12" height="7" viewBox="0 0 12 7">
          <path d="M0 0h12L6 7z" fill="currentColor" />
        </svg>
      )}
    </div>
  );
}

/** A system diagram drawn from project data, as real text so it reads on any screen and in any language. */
export default function Diagram({ id, data, lang, compact }: { id: string; data: DiagramData; lang: Lang; compact?: boolean }) {
  const t = ui[lang].diagram;
  const hasExternal = data.layers.some((l) => l.nodes.some((n) => !n.own));
  return (
    <figure data-diagram={id} className="m-0 rounded-lg bg-mist p-4 sm:p-6">
      <figcaption className="mb-4 font-semibold">{data.caption[lang]}</figcaption>
      {data.layers.map((layer, i) => (
        <Fragment key={i}>
          {i > 0 && <Connector label={layer.link?.[lang]} directed={data.directed} />}
          <ul
            className={`grid gap-2 ${
              layer.nodes.length === 3 ? "grid-cols-1 min-[30rem]:grid-cols-3" : layer.nodes.length === 2 ? "grid-cols-2" : "grid-cols-1"
            }`}
          >
            {layer.nodes.map((n) => (
              <li
                key={n.title.en}
                className={`flex min-w-0 flex-col items-center justify-center rounded-md px-2 py-3 text-center leading-snug ${n.own ? own : external}`}
              >
                <span className="font-semibold">{n.title[lang]}</span>
                {n.detail && <span className="mt-0.5 text-[0.875rem]">{n.detail[lang]}</span>}
                {hasExternal && <span className="sr-only">({n.own ? t.own : t.external})</span>}
              </li>
            ))}
          </ul>
        </Fragment>
      ))}

      {hasExternal && (
        <p aria-hidden="true" className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-[0.875rem] text-muted">
          <span className="flex items-center gap-2">
            <span className={`size-3 rounded-sm ${own}`} />
            {t.own}
          </span>
          <span className="flex items-center gap-2">
            <span className={`size-3 rounded-sm ${external}`} />
            {t.external}
          </span>
        </p>
      )}

      {data.steps && !compact && (
        <div className="mt-6 border-t-2 border-line pt-4">
          <p className="mb-3 font-semibold">{data.steps.title[lang]}</p>
          <ol className="list-decimal space-y-1.5 pl-5 marker:font-semibold marker:text-field">
            {data.steps.items[lang].map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </div>
      )}
      {data.note && <p className="mt-5 text-[0.95rem] text-muted">{data.note[lang]}</p>}
    </figure>
  );
}
