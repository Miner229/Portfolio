import Link from "next/link";
import { localePath, type Lang } from "@/data/i18n";
import { ui } from "@/data/ui";

export default function NotFoundPage({ lang }: { lang: Lang }) {
  const t = ui[lang].notFound;
  return (
    <div className="wrap py-24 md:py-32">
      <h1 className="display h1 max-w-[18ch]">{t.title}</h1>
      <p className="mb-6 mt-4 max-w-[34rem] text-[1.15rem] text-muted">{t.text}</p>
      <Link href={localePath(lang, "/")} className="link">
        {t.back}
      </Link>
    </div>
  );
}
