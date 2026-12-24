import type { MetadataRoute } from "next";
import { langs, localePath } from "@/data/i18n";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/projects", ...projects.map((p) => `/work/${p.slug}`)];
  const abs = (lang: (typeof langs)[number], path: string) => site.url + localePath(lang, path);
  return paths.flatMap((path) =>
    langs.map((lang) => ({
      url: abs(lang, path),
      alternates: { languages: { en: abs("en", path), ru: abs("ru", path) } },
    })),
  );
}
