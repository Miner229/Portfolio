import { l } from "./i18n";

/** Public address. A configured domain wins, then Vercel’s production domain. */
const url =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://portfolio-me-2f53.vercel.app");

export const site = {
  url: url.replace(/\/$/, ""),
  name: l("Timur Kuzhelev", "Тимур Кужелев"),
  role: l("Full-stack developer", "Full-stack разработчик"),
  title: l(
    "Timur Kuzhelev | Full-stack developer for web apps and integrations",
    "Тимур Кужелев | Full-stack разработчик: веб-приложения и интеграции",
  ),
  description: l(
    "Full-stack developer building web applications, business automation, API integrations and backends. Based in Almaty (UTC+5), working remotely.",
    "Full-stack разработчик: веб-приложения, автоматизация бизнеса, интеграции по API и бэкенд. Алматы (UTC+5), работаю удалённо.",
  ),
  headline: l(
    "I build web applications and connect your business systems.",
    "Создаю веб-приложения и связываю системы вашего бизнеса.",
  ),
  intro: l(
    "I’m Timur, a full-stack developer for backends, API integrations and business automation. I’ve built for a UK client and work remotely from Almaty.",
    "Я Тимур, full-stack разработчик: бэкенд, интеграции по API и автоматизация бизнес-процессов. Делал проект для клиента из Великобритании, работаю удалённо из Алматы.",
  ),
  location: l("Almaty, Kazakhstan (UTC+5)", "Алматы, Казахстан (UTC+5)"),
  about: l(
    [
      "I’ve been writing code since 2018. Most of my projects are for businesses that run customer service on CRM and billing systems: customer accounts, operator tools and the integrations between them.",
      "I’ve also built standalone applications, including an approval system for a UK client and live score tracking for tournaments.",
    ],
    [
      "Пишу код с 2018 года. Большая часть моих проектов — для бизнеса, где клиентский сервис держится на CRM и биллинге: личные кабинеты, инструменты операторов и интеграции между ними.",
      "Делаю и отдельные приложения: например, систему согласования заявок для клиента из Великобритании и живой подсчёт очков на турнирах.",
    ],
  ),
  // Empty values are never rendered. Email is the main contact, Telegram the second.
  contact: { email: "timurkuzhelev2004@gmail.com", telegram: "Osyaass", linkedin: "", github: "" },
};

export const emailSubject = l("Project inquiry", "Вопрос по проекту");
export const emailHref = (lang: "en" | "ru") =>
  `mailto:${site.contact.email}?subject=${encodeURIComponent(emailSubject[lang])}`;
export const telegramHref = `https://t.me/${site.contact.telegram}`;
export const telegramHandle = `@${site.contact.telegram}`;

/** Every configured contact link, email first. */
export function contactLinks(lang: "en" | "ru") {
  const { email, telegram, linkedin, github } = site.contact;
  return [
    email && { key: "email", href: emailHref(lang), label: email },
    telegram && { key: "telegram", href: telegramHref, label: "Telegram " + telegramHandle },
    linkedin && { key: "linkedin", href: linkedin, label: "LinkedIn" },
    github && { key: "github", href: github, label: "GitHub" },
  ].filter(Boolean) as { key: string; href: string; label: string }[];
}
