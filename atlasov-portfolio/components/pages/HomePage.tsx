import Link from "next/link";
import ContactButtons from "@/components/ContactButtons";
import CopyEmail from "@/components/CopyEmail";
import KeepHyphens from "@/components/KeepHyphens";
import LatencyChart from "@/components/LatencyChart";
import ProjectFeature from "@/components/ProjectFeature";
import TechList from "@/components/TechList";
import { localePath, type Lang } from "@/data/i18n";
import { additionalProjects, getProject, projects } from "@/data/projects";
import { services, steps } from "@/data/services";
import { emailHref, site } from "@/data/site";
import { skills } from "@/data/skills";
import { ui } from "@/data/ui";

export default function HomePage({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const facts = [
    { label: t.facts.availability, value: t.facts.availabilityValue },
    { label: t.facts.location, value: site.location[lang], extra: t.facts.overlapValue },
    { label: t.facts.languages, value: t.facts.languagesValue },
  ];

  return (
    <>
      <section id="intro" aria-labelledby="intro-title" className="on-field bg-field text-white">
        <div className="wrap grid gap-8 pb-10 pt-7 sm:pt-10 lg:grid-cols-12 lg:items-center lg:gap-14 lg:pb-16 lg:pt-16">
          <div className="lg:col-span-7">
            <h1 id="intro-title" className="display h1">
              <KeepHyphens text={site.headline[lang]} />
            </h1>
            <p className="mt-4 max-w-[34rem] text-soft sm:mt-5 sm:text-[1.15rem]">{site.intro[lang]}</p>
            <div className="mt-5 flex flex-wrap gap-3 sm:mt-7">
              <a href={emailHref(lang)} className="btn btn-signal">
                {t.emailMe}
              </a>
              <a href="#work" className="btn btn-line">
                {t.seeWork}
              </a>
            </div>
          </div>
          <div className="lg:col-span-5">
            <LatencyChart lang={lang} />
          </div>
        </div>
        <div className="border-t border-white/25">
          <dl className="wrap grid gap-5 py-6 md:grid-cols-[1fr_1.4fr_1fr] md:gap-10">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="text-[0.95rem] text-soft">{f.label}</dt>
                <dd className="font-semibold">{f.value}</dd>
                {f.extra && <dd className="text-[0.95rem] text-soft">{f.extra}</dd>}
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="work" aria-labelledby="work-title" className="wrap py-16 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
          <h2 id="work-title" className="display h2">
            {t.sections.work}
          </h2>
          <Link href={localePath(lang, "/projects")} className="link">
            {t.allProjects}
          </Link>
        </div>
        <div className="mt-10 space-y-20 md:mt-14 md:space-y-28">
          {projects.map((p) => (
            <ProjectFeature key={p.slug} project={p} lang={lang} />
          ))}
        </div>

        <h3 className="display h3 mt-20 border-t-2 border-ink pt-8 md:mt-28">{t.sections.also}</h3>
        <ul className="mt-6 grid gap-x-14 gap-y-8 md:grid-cols-2">
          {additionalProjects.map((p) => (
            <li key={p.name.en}>
              <h4 className="text-lg font-semibold leading-snug">{p.name[lang]}</h4>
              <p className="text-[0.95rem] font-semibold text-muted">{p.note[lang]}</p>
              <p className="my-2 max-w-[32rem]">{p.description[lang]}</p>
              <TechList items={p.stack} label={t.technologies} />
            </li>
          ))}
        </ul>
      </section>

      <section id="services" aria-labelledby="services-title" className="bg-mist py-16 md:py-24">
        <div className="wrap">
          <h2 id="services-title" className="display h2">
            {t.sections.services}
          </h2>
          <ul className="mt-10 grid gap-x-16 gap-y-10 md:grid-cols-2">
            {services.map((s) => (
              <li key={s.title.en} className="border-t-2 border-ink pt-5">
                <h3 className="display h3">{s.title[lang]}</h3>
                <p className="mt-3 max-w-[32rem]">{s.text[lang]}</p>
                <Link href={localePath(lang, `/work/${s.slug}`)} className="link mt-2">
                  {t.example}: {getProject(s.slug)!.name[lang]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="process" aria-labelledby="process-title" className="wrap grid gap-14 py-16 md:py-24 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 id="process-title" className="display h2">
            {t.sections.process}
          </h2>
          <ol className="mt-10 space-y-8">
            {steps.map((s, i) => (
              <li key={s.title.en} className="grid grid-cols-[2.75rem_1fr] gap-4">
                <span aria-hidden="true" className="display flex size-11 items-center justify-center rounded-full bg-field text-[1.4rem] text-white">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-semibold leading-snug">{s.title[lang]}</h3>
                  <p className="mt-1 max-w-[32rem]">{s.text[lang]}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <h3 className="display h3">{t.sections.tools}</h3>
          <dl className="mt-6 space-y-5">
            {skills.map((s) => (
              <div key={s.group.en}>
                <dt className="font-semibold">{s.group[lang]}</dt>
                <dd className="text-muted">{s.items[lang]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="about" aria-labelledby="about-title" className="wrap pb-16 md:pb-24">
        <div className="grid gap-6 border-t-2 border-ink pt-10 lg:grid-cols-12">
          <h2 id="about-title" className="display h2 lg:col-span-4">
            {t.sections.about}
          </h2>
          <div className="max-w-[40rem] space-y-4 text-[1.15rem] lg:col-span-8">
            {site.about[lang].map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" aria-labelledby="contact-title" className="on-field bg-field py-16 text-white md:py-24">
        <div className="wrap">
          <h2 id="contact-title" className="display h1 max-w-[18ch]">
            {t.cta.title}
          </h2>
          <p className="mb-8 mt-4 max-w-[36rem] text-[1.15rem] text-soft">{t.cta.text}</p>
          <ContactButtons lang={lang} tone="field" />
          <p className="mt-5 flex flex-wrap items-center gap-x-5">
            <span className="select-all break-all text-lg">{site.contact.email}</span>
            <CopyEmail email={site.contact.email} labels={t} />
          </p>
        </div>
      </section>
    </>
  );
}
