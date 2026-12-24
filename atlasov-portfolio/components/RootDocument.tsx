import { display, sans } from "@/lib/fonts";
import { localePath, type Lang } from "@/data/i18n";
import { emailHref, site, telegramHref } from "@/data/site";
import { ui } from "@/data/ui";
import Footer from "./Footer";
import Nav from "./Nav";

/** Describes the person to search engines. Every value is also visible on the site. */
function personSchema(lang: Lang) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name[lang],
    alternateName: site.name[lang === "en" ? "ru" : "en"],
    jobTitle: site.role[lang],
    url: site.url + localePath(lang, "/"),
    email: `mailto:${site.contact.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Almaty", addressCountry: "KZ" },
    knowsLanguage: ["en", "ru"],
    sameAs: [telegramHref],
  };
}

/** The whole HTML document for one language. Used by each root layout. */
export default function RootDocument({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const t = ui[lang];
  const links = [
    { href: localePath(lang, "/projects"), label: t.nav.projects, match: localePath(lang, "/projects") },
    { href: localePath(lang, "/", "services"), label: t.nav.services },
    { href: localePath(lang, "/", "process"), label: t.nav.process },
    { href: localePath(lang, "/", "about"), label: t.nav.about },
    { href: localePath(lang, "/", "contact"), label: t.nav.contact },
  ];
  return (
    <html lang={lang} className={`${sans.variable} ${display.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:bg-paper focus:px-4 focus:py-2 focus:text-ink"
        >
          {t.skip}
        </a>
        <Nav
          lang={lang}
          name={site.name[lang]}
          homeHref={localePath(lang, "/")}
          links={links}
          cvHref={null}
          email={{ href: emailHref(lang), label: t.emailShort, tiny: t.emailTiny }}
          telegram={{ href: telegramHref, label: t.telegramCta }}
          labels={{ menu: t.menu, close: t.close, cv: t.downloadCv, language: t.langLabel, main: t.mainNav }}
        />
        <main id="main">{children}</main>
        <Footer lang={lang} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema(lang)) }} />
      </body>
    </html>
  );
}
