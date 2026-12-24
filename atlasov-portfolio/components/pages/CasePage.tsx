import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Bullets from "@/components/Bullets";
import ContactButtons from "@/components/ContactButtons";
import TechList from "@/components/TechList";
import VisualFrame from "@/components/visuals/VisualFrame";
import { pageMetadata } from "@/lib/metadata";
import { localePath, type Lang } from "@/data/i18n";
import { getProject, projects } from "@/data/projects";
import { ui } from "@/data/ui";

export function caseParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function caseMetadata(lang: Lang, slug: string): Metadata {
  const project = getProject(slug);
  if (!project) return {};
  const t = ui[lang];
  return pageMetadata(lang, `/work/${slug}`, `${project.name[lang]}: ${t.case.suffix}`, project.purpose[lang], "article");
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t-2 border-ink pb-10 pt-5">
      <h2 className="display h3 mb-4">{title}</h2>
      {children}
    </section>
  );
}

function Paras({ items }: { items: string[] }) {
  return (
    <div className="max-w-[40rem] space-y-4">
      {items.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  );
}

export default function CasePage({ lang, slug }: { lang: Lang; slug: string }) {
  const project = getProject(slug);
  if (!project) notFound();

  const t = ui[lang];
  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="wrap">
      <header className="pb-10 pt-6 md:pt-10">
        <Link href={localePath(lang, "/projects")} className="link">
          {t.case.back}
        </Link>
        <h1 className="display h1 mt-6 max-w-[24ch]">{project.name[lang]}</h1>
        <p className="mt-3 font-semibold text-muted">{project.badge[lang]}</p>
        <p className="mt-4 max-w-[40rem] text-[1.2rem]">{project.purpose[lang]}</p>
        <p className="mt-4 max-w-[40rem] text-[1.35rem] font-semibold leading-snug text-field">{project.result[lang]}</p>
      </header>

      <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
        <div className="lg:order-2 lg:col-span-6 lg:[@media(min-height:52rem)]:sticky lg:[@media(min-height:52rem)]:top-24">
          <VisualFrame project={project} lang={lang} />
        </div>
        <div className="lg:col-span-6">
          <Block title={t.case.context}>
            <Paras items={project.study.overview[lang]} />
          </Block>
          <Block title={t.case.work}>
            <Bullets items={project.contribution[lang]} />
          </Block>
          {project.study.approach && (
            <Block title={t.case.approach}>
              <Paras items={project.study.approach[lang]} />
            </Block>
          )}
          <Block title={t.case.outcome}>
            <Paras items={project.study.outcome[lang]} />
          </Block>
          <Block title={t.case.stack}>
            <TechList items={project.stack} label={t.technologies} />
          </Block>
        </div>
      </div>

      <section className="rounded-lg bg-mist p-6 sm:p-10">
        <h2 className="display h2">{t.case.ctaTitle}</h2>
        <p className="mb-6 mt-3 max-w-[36rem]">{t.cta.text}</p>
        <ContactButtons lang={lang} tone="paper" />
      </section>

      <nav aria-label={t.case.nav} className="flex flex-col gap-2 py-10 sm:flex-row sm:items-center sm:justify-between">
        <Link href={localePath(lang, "/projects")} className="link">
          {t.case.backWork}
        </Link>
        <p className="text-muted">
          {t.case.next}:{" "}
          <Link href={localePath(lang, `/work/${next.slug}`)} className="link">
            {next.name[lang]}
          </Link>
        </p>
      </nav>
    </article>
  );
}
