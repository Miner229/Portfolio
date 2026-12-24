import Image from "next/image";
import type { Lang } from "@/data/i18n";
import type { Project } from "@/data/projects";
import { ui } from "@/data/ui";
import Diagram from "./Diagram";

/** The project's diagram, followed by a real screenshot when one is configured. */
export default function VisualFrame({ project, lang, compact }: { project: Project; lang: Lang; compact?: boolean }) {
  const shot = project.screenshot;
  return (
    <div className="space-y-5">
      <Diagram id={project.slug} data={project.diagram} lang={lang} compact={compact} />
      {shot && (
        <figure className="m-0">
          <Image
            src={shot.src}
            alt={shot.alt[lang]}
            width={shot.width}
            height={shot.height}
            sizes="(min-width: 1024px) 680px, 100vw"
            className="h-auto w-full rounded-lg border border-line"
          />
          <figcaption className="mt-2 text-[0.875rem] text-muted">{ui[lang].screenshot}</figcaption>
        </figure>
      )}
    </div>
  );
}
