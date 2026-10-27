import { l } from "./i18n";

export const site = {
  name: "Alexei Atlasov",
  initials: "AA",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  role: l("Senior Full Stack Developer", "Senior Full Stack разработчик"),
  title: l("Alexei Atlasov | Senior Full Stack Developer", "Алексей Атласов | Senior Full Stack разработчик"),
  description: l(
    "Alexei Atlasov, a full stack developer from Kazakhstan. Customer portals, CRM integrations, operator workspaces and internal tools for businesses.",
    "Алексей Атласов, full stack разработчик из Казахстана. Клиентские порталы, интеграции с CRM, рабочие места операторов и внутренние инструменты для бизнеса.",
  ),
  headline: l(
    "I build customer portals, operator workspaces and internal tools for businesses.",
    "Я создаю клиентские порталы, рабочие места операторов и внутренние инструменты для бизнеса.",
  ),
  intro: l(
    "I take a system from API and database design through the interface, testing and deployment. Recent work: customer accounts, operator workspaces and approval workflows.",
    "Беру систему от проектирования API и базы данных до интерфейса, тестирования и развёртывания. Недавние работы: личные кабинеты, рабочие места операторов и процессы согласования.",
  ),
  about: l(
    [
      "I am a full stack developer from Kazakhstan, building commercial software since 2018. I take a system from API and database design through implementation and testing to deployment.",
      "Most of my projects are for businesses that run customer service on CRM and billing systems: customer accounts, operator tools and the integrations between them.",
      "I also build standalone applications for clients, such as an employee approval system for a UK client and a live scoring system for tournaments.",
      "I work remotely.",
    ],
    [
      "Я full stack разработчик из Казахстана, пишу коммерческое ПО с 2018 года. Беру систему от проектирования API и базы данных через реализацию и тестирование до развёртывания.",
      "Большая часть моих проектов — для бизнеса, где клиентский сервис держится на CRM и биллинге: личные кабинеты, инструменты операторов и интеграции между ними.",
      "Также делаю отдельные приложения для клиентов: например, систему согласования заявок сотрудников для клиента из Великобритании и систему живого подсчёта очков для турниров.",
      "Работаю удалённо.",
    ],
  ),
  // Empty values are never rendered. Telegram is the main contact.
  contact: { telegram: "Osyaass", email: "", linkedin: "", github: "" },
};

export const telegramHref = `https://t.me/${site.contact.telegram}`;
export const telegramHandle = `@${site.contact.telegram}`;

/** Every configured contact link, Telegram first. */
export function contactLinks() {
  const { telegram, email, linkedin, github } = site.contact;
  return [
    telegram && { key: "telegram", href: telegramHref, label: "Telegram " + telegramHandle },
    email && { key: "email", href: `mailto:${email}`, label: email },
    linkedin && { key: "linkedin", href: linkedin, label: "LinkedIn" },
    github && { key: "github", href: github, label: "GitHub" },
  ].filter(Boolean) as { key: string; href: string; label: string }[];
}

/** Technology names for the strip under the introduction (all from the CV; obvious ones like SQL or HTML are left out). */
export const ticker = [
  "Python", "Node.js", "React", "TypeScript", "Vue.js", "Nuxt.js", "PostgreSQL", "ASP.NET Core",
  "Dynamics 365", "Redis", "Docker", "CI/CD", "gRPC", "SignalR",
];
