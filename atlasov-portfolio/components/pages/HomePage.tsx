import Link from "next/link";
import ArrowLink from "@/components/ArrowLink";
import ProjectFeature from "@/components/ProjectFeature";
import Reveal from "@/components/Reveal";
import Section from "@/components/Section";
import SectionIndex from "@/components/SectionIndex";
import TechList from "@/components/TechList";
import TechStrip from "@/components/TechStrip";
import { localePath, type Lang } from "@/data/i18n";
import { additionalProjects, projects } from "@/data/projects";
import { process, services } from "@/data/services";
import { site, telegramHandle, telegramHref, ticker } from "@/data/site";
import { skills } from "@/data/skills";
import { ui } from "@/data/ui";

const btn = "px-6 py-3 font-medium";
const solid = `${btn} bg-ink text-paper hover:bg-accent focus-visible:bg-accent`;
const outline = `${btn} border border-ink hover:border-accent hover:text-accent focus-visible:border-accent`;
const pad = (n: number) => String(n).padStart(2, "0");

export default function HomePage({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const name = lang === "ru" ? "Алексей Атласов" : site.name;
  const items = [
    { id: "intro", label: t.index.intro },
    { id: "work", label: t.index.work },
    { id: "services", label: t.index.services },
    { id: "process", label: t.index.process },
    { id: "about", label: t.index.about },
    { id: "contact", label: t.index.contact },
  ];

  return (
    <>
      <SectionIndex items={items} label={t.sectionsNav} />
      <div className="mx-auto w-full max-w-[1160px] px-5 sm:px-8">
        {/* Introduction */}
        <section id="intro" aria-labelledby="intro-title" className="pb-14 pt-14 md:pb-20 md:pt-24">
          <p className="hero-in text-lg font-medium text-accent">
            {name}, {site.role[lang]}
          </p>
          <h1
            id="intro-title"
            className="hero-in mt-5 max-w-[20ch] text-[clamp(2.3rem,5.6vw,4.6rem)] font-medium leading-[1.06] tracking-[-0.03em]"
            style={{ animationDelay: "60ms" }}
          >
            {site.headline[lang]}
          </h1>
          <p
            className="hero-in mt-8 max-w-[40rem] text-[1.2rem] leading-relaxed text-muted md:text-[1.3rem]"
            style={{ animationDelay: "200ms" }}
          >
            {site.intro[lang]}
          </p>
          <div className="hero-in mt-10 flex flex-wrap gap-4" style={{ animationDelay: "300ms" }}>
            <a href={telegramHref} target="_blank" rel="noopener noreferrer" className={solid}>
              {t.discuss}
            </a>
            <a href="#work" className={outline}>
              {t.seeProjects}
            </a>
          </div>
          <dl
            className="hero-in mt-14 grid gap-x-10 gap-y-5 border-t border-line pt-6 text-[0.95rem] md:grid-cols-[2fr_1fr]"
            style={{ animationDelay: "400ms" }}
          >
            <div>
              <dt className="text-muted">{t.hero.proofLabel}</dt>
              <dd className="font-medium">{t.hero.proofValue}</dd>
            </div>
            <div>
              <dt className="text-muted">{t.hero.locationLabel}</dt>
              <dd className="font-medium">{t.hero.locationValue}</dd>
            </div>
          </dl>
        </section>

        <TechStrip items={ticker} label={t.tickerLabel} />

        {/* Selected work: finished projects first */}
        <section id="work" aria-labelledby="work-title" className="pt-16 md:pt-24">
          <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4 md:mb-14">
            <h2 id="work-title" className="text-lg font-medium text-muted">
              {t.sections.work}
            </h2>
            <ArrowLink href={localePath(lang, "/projects")}>{t.allProjects}</ArrowLink>
          </div>
          {projects.map((p, i) => (
            <ProjectFeature key={p.slug} project={p} index={i} total={projects.length} lang={lang} />
          ))}

          <div className="border-t border-line pt-10">
            <h3 className="mb-6 text-lg font-medium text-muted">{t.sections.more}</h3>
            <Reveal>
              <ul className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
                {additionalProjects.map((p) => (
                  <li key={p.name.en} className="border-t border-line pt-4">
                    <h4 className="text-lg font-medium leading-snug">{p.name[lang]}</h4>
                    {p.note[lang] && <p className="mt-1 font-mono text-[0.75rem] text-accent">{p.note[lang]}</p>}
                    <p className="mb-3 mt-2 text-[0.98rem] text-muted">{p.description[lang]}</p>
                    <TechList items={p.stack} label={t.technologies} />
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* Services: what the work above adds up to */}
        <div className="mt-16 md:mt-24" />
        <Section id="services" title={t.sections.services}>
          <ul>
            {services.map((s) => (
              <li key={s.title.en} className="grid gap-3 border-t border-line py-6 first:border-t-0 first:pt-0 md:grid-cols-[1fr_1.3fr_auto] md:items-baseline md:gap-8">
                <h3 className="text-xl font-medium leading-snug">{s.title[lang]}</h3>
                <p className="text-muted">{s.text[lang]}</p>
                <Link
                  href={localePath(lang, s.slug ? `/work/${s.slug}` : "/projects")}
                  className="w-fit whitespace-nowrap border-b border-ink text-[0.95rem] font-medium hover:border-accent hover:text-accent focus-visible:border-accent"
                >
                  {t.seeExample}
                </Link>
              </li>
            ))}
          </ul>
        </Section>

        {/* Process */}
        <Section id="process" title={t.sections.process}>
          <Reveal>
            <ol className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
              {process.map((s, i) => (
                <li key={s.title.en} className="border-t border-ink pt-4">
                  <p className="font-mono text-[0.8rem] text-accent">{pad(i + 1)}</p>
                  <h3 className="mt-2 text-lg font-medium leading-snug">{s.title[lang]}</h3>
                  <p className="mt-2 text-[0.95rem] text-muted">{s.text[lang]}</p>
                </li>
              ))}
            </ol>
          </Reveal>
          <dl className="mt-14">
            <dt className="mb-4 text-lg font-medium text-muted">{t.sections.tools}</dt>
            {skills.map((s) => (
              <div key={s.group.en} className="grid gap-1 border-t border-line py-4 md:grid-cols-9 md:gap-8">
                <dd className="font-medium md:col-span-3">{s.group[lang]}</dd>
                <dd className="text-[0.98rem] text-muted md:col-span-6">{s.items[lang]}</dd>
              </div>
            ))}
          </dl>
        </Section>

        {/* About */}
        <Section id="about" title={t.sections.about}>
          <div className="max-w-[40rem] space-y-5 text-[1.08rem]">
            {site.about[lang].map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Section>

        {/* Contact */}
        <section id="contact" aria-labelledby="contact-title" className="border-t border-line py-16 md:py-24">
          <Reveal>
            <h2
              id="contact-title"
              className="max-w-[20ch] text-[clamp(2rem,4.8vw,3.7rem)] font-medium leading-[1.08] tracking-[-0.03em]"
            >
              {t.cta.title}
            </h2>
            <p className="mt-6 max-w-[36rem] text-[1.15rem] text-muted">{t.cta.text}</p>
            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a href={telegramHref} target="_blank" rel="noopener noreferrer" className={solid}>
                {t.telegramCta}
              </a>
              <span className="font-mono text-[0.95rem]">{telegramHandle}</span>
            </div>
          </Reveal>
        </section>
      </div>
    </>
  );
}
