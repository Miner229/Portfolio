import { type Lang } from "@/data/i18n";
import { emailHref, telegramHref } from "@/data/site";
import { ui } from "@/data/ui";

/** Email first, Telegram second. `tone` follows the background behind the buttons. */
export default function ContactButtons({ lang, tone }: { lang: Lang; tone: "field" | "paper" }) {
  const t = ui[lang];
  return (
    <div className="flex flex-wrap gap-3">
      <a href={emailHref(lang)} className={`btn ${tone === "field" ? "btn-signal" : "btn-solid"}`}>
        {t.emailMe}
      </a>
      <a
        href={telegramHref}
        target="_blank"
        rel="noopener noreferrer"
        className={`btn btn-line ${tone === "paper" ? "text-field hover:bg-mist" : ""}`}
      >
        {t.telegramCta}
      </a>
    </div>
  );
}
