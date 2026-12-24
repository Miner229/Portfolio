import Link from "next/link";
import ContactButtons from "@/components/ContactButtons";
import TechList from "@/components/TechList";
import { localePath, type Lang } from "@/data/i18n";
import { additionalProjects, projects } from "@/data/projects";
import { ui } from "@/data/ui";

export default function ProjectsPage({ lang }: { lang: Lang }) {
  const t = ui[lang];
  return (
    <div className="wrap">
      <header className="pb-10 pt-10 md:pb-14 md:pt-16">
        <h1 className="display h1">{t.projectsPage.title}</h1>
        <p className="mt-4 max-w-[34rem] text-[1.2rem] text-muted">{t.projectsPage.intro}</p>
      </header>

      <section aria-labelledby="cases-title">
        <h2 id="cases-title" className="sr-only">
          {t.projectsPage.cases}
        </h2>
        <ul>
          {projects.map((p) => (
            <li key={p.slug} className="grid gap-4 border-t-2 border-ink py-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <h3 className="display h3">{p.name[lang]}</h3>
                <p className="mt-2 font-semibold text-muted">{p.badge[lang]}</p>
              </div>
              <div className="lg:col-span-7">
                <p className="max-w-[38rem]">{p.purpose[lang]}</p>
                <p className="my-3 max-w-[38rem] text-[1.15rem] font-semibold leading-snug text-field">{p.result[lang]}</p>
                <TechList items={p.stack} label={t.technologies} />
                <Link href={localePath(lang, `/work/${p.slug}`)} className="link mt-3">
                  {t.readCase}
                  <span className="sr-only">: {p.name[lang]}</span>
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="more-title" className="border-t-2 border-ink pb-16 pt-10">
        <h2 id="more-title" className="display h2">
          {t.projectsPage.more}
        </h2>
        <ul className="mt-8 grid gap-x-14 gap-y-8 md:grid-cols-2">
          {additionalProjects.map((p) => (
            <li key={p.name.en}>
              <h3 className="text-lg font-semibold leading-snug">{p.name[lang]}</h3>
              <p className="text-[0.95rem] font-semibold text-muted">{p.note[lang]}</p>
              <p className="my-2 max-w-[32rem]">{p.description[lang]}</p>
              <TechList items={p.stack} label={t.technologies} />
            </li>
          ))}
        </ul>
        <p className="mb-12 mt-8 max-w-[40rem] text-muted">{t.projectsPage.smaller}</p>
        <ContactButtons lang={lang} tone="paper" />
      </section>
    </div>
  );
}
