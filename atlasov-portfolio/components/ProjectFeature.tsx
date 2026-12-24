import Link from "next/link";
import { localePath, type Lang } from "@/data/i18n";
import type { Project } from "@/data/projects";
import { ui } from "@/data/ui";
import TechList from "./TechList";
import VisualFrame from "./visuals/VisualFrame";

export default function ProjectFeature({ project, lang }: { project: Project; lang: Lang }) {
  const t = ui[lang];
  const href = localePath(lang, `/work/${project.slug}`);
  return (
    <article className="grid gap-8 lg:grid-cols-12 lg:gap-14">
      <div className="lg:col-span-6">
        <h3 className="display h3">{project.name[lang]}</h3>
        <p className="mt-2 font-semibold text-muted">{project.badge[lang]}</p>
        <p className="mt-4 max-w-[36rem]">{project.purpose[lang]}</p>
        <p className="mb-5 mt-4 max-w-[34rem] text-[1.25rem] font-semibold leading-snug text-field">{project.result[lang]}</p>
        <div>
          <TechList items={project.stack} label={t.technologies} />
        </div>
        <Link href={href} className="link mt-4">
          {t.readCase}
          <span className="sr-only">: {project.name[lang]}</span>
        </Link>
      </div>
      <div className="lg:col-span-6">
        <VisualFrame project={project} lang={lang} compact />
      </div>
    </article>
  );
}
