import Link from "next/link";
import { getCvHref } from "@/lib/cv";
import { localePath, type Lang } from "@/data/i18n";
import { contactLinks, site } from "@/data/site";
import { ui } from "@/data/ui";

export default function Footer({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const cv = getCvHref(lang);
  const links = [
    { href: localePath(lang, "/projects"), label: t.nav.projects },
    { href: localePath(lang, "/", "services"), label: t.nav.services },
    { href: localePath(lang, "/", "process"), label: t.nav.process },
    { href: localePath(lang, "/", "about"), label: t.nav.about },
    { href: localePath(lang, "/", "contact"), label: t.nav.contact },
  ];
  const linkClass = "inline-block py-1.5 underline-offset-4 hover:underline";
  return (
    <footer className="on-field bg-deep text-white">
      <div className="wrap grid gap-8 py-12 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-5">
          <p translate="no" className="display text-[1.8rem]">{site.name[lang]}</p>
          <p className="mt-1 font-semibold">{site.role[lang]}</p>
          <p className="mt-3 max-w-[26rem] text-soft">{t.footer.tagline}</p>
        </div>
        <nav aria-label={t.footerNav} className="md:col-span-3">
          <p className="mb-2 font-semibold">{t.footer.navigation}</p>
          <ul className="grid grid-cols-2 text-soft md:grid-cols-1">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-4">
          <p className="mb-2 font-semibold">{t.footer.contact}</p>
          <ul className="text-soft">
            {contactLinks(lang).map((c) => (
              <li key={c.key}>
                <a
                  href={c.href}
                  {...(c.key !== "email" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={`${linkClass} break-all`}
                >
                  {c.label}
                </a>
              </li>
            ))}
            {cv && (
              <li>
                <a href={cv} download className={linkClass}>
                  {t.downloadCv}
                </a>
              </li>
            )}
            <li className="py-1.5">{site.location[lang]}</li>
          </ul>
        </div>
        <p className="text-[0.875rem] text-soft md:col-span-12">
          © {new Date().getFullYear()} {site.name[lang]}
        </p>
      </div>
    </footer>
  );
}
