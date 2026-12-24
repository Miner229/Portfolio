import type { Metadata, Viewport } from "next";
import { langs, localePath, type Lang } from "@/data/i18n";
import { site } from "@/data/site";

const ogLocale = { en: "en_GB", ru: "ru_RU" } as const;
const ogImage = (lang: Lang) => ({
  url: `/og-${lang}.png`,
  width: 1200,
  height: 630,
  alt: `${site.name[lang]}, ${site.role[lang]}`,
});

export const viewport: Viewport = { themeColor: "#1c33bd" };

/** Site-wide metadata for one language (used by each root layout). */
export function baseMetadata(lang: Lang): Metadata {
  return {
    metadataBase: new URL(site.url),
    title: { default: site.title[lang], template: `%s | ${site.name[lang]}` },
    description: site.description[lang],
    authors: [{ name: site.name[lang] }],
  };
}

/** Per-page metadata with canonical and hreflang links between the two languages. */
export function pageMetadata(
  lang: Lang,
  path: string,
  title?: string,
  description?: string,
  type: "website" | "article" = "website",
): Metadata {
  const languages: Record<string, string> = {};
  for (const l of langs) languages[l] = localePath(l, path);
  languages["x-default"] = localePath("en", path);
  const fullTitle = title ? `${title} | ${site.name[lang]}` : site.title[lang];
  const summary = description ?? site.description[lang];
  return {
    ...(title ? { title } : {}),
    description: summary,
    alternates: { canonical: localePath(lang, path), languages },
    openGraph: {
      type,
      siteName: site.name[lang],
      locale: ogLocale[lang],
      alternateLocale: [ogLocale[lang === "en" ? "ru" : "en"]],
      url: localePath(lang, path),
      title: fullTitle,
      description: summary,
      images: [ogImage(lang)],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description: summary, images: [ogImage(lang)] },
  };
}
