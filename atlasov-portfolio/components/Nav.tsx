"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { langs, type Lang } from "@/data/i18n";

type Props = {
  lang: Lang;
  name: string;
  homeHref: string;
  links: { href: string; label: string; match?: string }[];
  cvHref: string | null;
  email: { href: string; label: string; tiny: string };
  telegram: { href: string; label: string };
  labels: { menu: string; close: string; cv: string; language: string; main: string };
};

function otherPath(pathname: string, to: Lang): string {
  const base = pathname.replace(/^\/ru(?=\/|$)/, "") || "/";
  return to === "en" ? base : base === "/" ? "/ru" : `/ru${base}`;
}

function LangSwitch({ lang, label }: { lang: Lang; label: string }) {
  const pathname = usePathname() || "/";
  return (
    <div role="group" aria-label={label} translate="no" className="flex items-center text-[0.9rem] font-semibold">
      {langs.map((l) =>
        l === lang ? (
          <span key={l} aria-current="true" className="px-2 py-2 underline decoration-signal decoration-2 underline-offset-8">
            {l.toUpperCase()}
          </span>
        ) : (
          <a key={l} href={otherPath(pathname, l)} lang={l} hrefLang={l} className="px-2 py-2 text-soft hover:text-white">
            {l.toUpperCase()}
          </a>
        ),
      )}
    </div>
  );
}

export default function Nav({ lang, name, homeHref, links, cvHref, email, telegram, labels }: Props) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const pathname = usePathname() || "/";
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const current = (m?: string) => (m && pathname.startsWith(m) ? ("page" as const) : undefined);

  return (
    <header className="on-field sticky top-0 z-40 border-b border-white/20 bg-field text-white">
      <nav aria-label={labels.main} className="wrap flex h-16 items-center justify-between gap-3">
        <Link href={homeHref} translate="no" className="display whitespace-nowrap py-2 text-[1.3rem] sm:text-[1.45rem]" onClick={close}>
          {name}
        </Link>

        <div className="hidden items-center gap-5 lg:flex">
          <ul className="flex items-center gap-5 xl:gap-7">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={current(l.match)}
                  className="block whitespace-nowrap py-2 text-[0.95rem] underline-offset-8 hover:underline aria-[current=page]:underline"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <LangSwitch lang={lang} label={labels.language} />
          {cvHref && (
            <a href={cvHref} download className="btn btn-small btn-line">
              {labels.cv}
            </a>
          )}
          <a href={email.href} className="btn btn-small btn-signal">
            {email.label}
          </a>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <a href={email.href} className="btn btn-small btn-signal hidden! px-3! min-[23rem]:inline-flex!">
            {email.tiny}
          </a>
          <LangSwitch lang={lang} label={labels.language} />
          <button
            ref={button}
            type="button"
            className="-mr-2 min-h-11 cursor-pointer px-2 font-semibold"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? labels.close : labels.menu}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        inert={!open}
        className={`absolute inset-x-0 top-full grid transition-[grid-template-rows,visibility] duration-200 ease-out lg:hidden ${
          open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
        }`}
      >
        <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain">
          <div className="bg-deep">
            <div className="wrap pb-6 pt-2">
              <ul>
                {links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} aria-current={current(l.match)} className="block py-3 text-lg" onClick={close}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex flex-wrap gap-3">
                <a href={email.href} className="btn btn-signal">
                  {email.label}
                </a>
                <a href={telegram.href} target="_blank" rel="noopener noreferrer" className="btn btn-line">
                  {telegram.label}
                </a>
                {cvHref && (
                  <a href={cvHref} download className="btn btn-line">
                    {labels.cv}
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
