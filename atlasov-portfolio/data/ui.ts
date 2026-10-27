import { l, type L } from "./i18n";

export type Ui = {
  skip: string; menu: string; close: string; mainNav: string; footerNav: string; sectionsNav: string; langLabel: string;
  nav: { projects: string; services: string; about: string; contact: string };
  index: { intro: string; work: string; services: string; process: string; about: string; contact: string };
  telegramCta: string; discuss: string; seeProjects: string; downloadCv: string; allProjects: string; readCase: string; seeExample: string;
  contribution: string; resultLabel: string; technologies: string; tickerLabel: string;
  hero: { proofLabel: string; proofValue: string; locationLabel: string; locationValue: string };
  sections: { work: string; more: string; services: string; process: string; tools: string; about: string };
  projectsPage: { title: string; intro: string; selected: string; more: string; description: string };
  case: { back: string; overview: string; role: string; work: string; decisions: string; delivered: string; stack: string; nav: string; backWork: string; next: string; suffix: string };
  cta: { title: string; text: string };
  footer: { tagline: string; navigation: string; contact: string };
  visual: { illustrative: string; screenshot: string; crm: string; operator: string; bonus: string };
  notFound: { title: string; text: string; back: string; metaTitle: string };
};

const en: Ui = {
  skip: "Skip to content", menu: "Menu", close: "Close", mainNav: "Main", footerNav: "Footer", sectionsNav: "Page sections", langLabel: "Language",
  nav: { projects: "Projects", services: "Services", about: "About", contact: "Contact" },
  index: { intro: "Intro", work: "Work", services: "Services", process: "Process", about: "About", contact: "Contact" },
  telegramCta: "Message on Telegram", discuss: "Discuss a project", seeProjects: "See projects", downloadCv: "Download CV",
  allProjects: "All projects", readCase: "Read case study", seeExample: "See an example",
  contribution: "What I did", resultLabel: "Result", technologies: "Technologies", tickerLabel: "Technologies I work with",
  hero: {
    proofLabel: "Recent result", proofValue: "Key endpoints of an operator platform: 500–700 ms down to 150–220 ms",
    locationLabel: "Based in", locationValue: "Kazakhstan, remote projects",
  },
  sections: { work: "Selected work", more: "More projects", services: "What I build", process: "How a project runs", tools: "Tools", about: "About" },
  projectsPage: {
    title: "Projects", intro: "Three case studies and four smaller projects.", selected: "Case studies", more: "More projects",
    description: "Finished projects by Alexei Atlasov: an operator workspace, an approval system and customer accounts with a CRM.",
  },
  case: {
    back: "Projects", overview: "Overview", role: "My role and scope", work: "Main implementation work", decisions: "Technical constraints and decisions",
    delivered: "Delivered functionality and results", stack: "Stack", nav: "Case studies", backWork: "Back to projects", next: "Next", suffix: "case study",
  },
  cta: {
    title: "Have a customer portal, integration or internal tool to build?",
    text: "Send me a short description of what the system should do and who will use it. The quickest way to reach me is Telegram.",
  },
  footer: { tagline: "Full stack developer building customer portals, CRM integrations and internal tools.", navigation: "Navigation", contact: "Contact" },
  visual: {
    illustrative: "Illustrative interface · fictional sample data, not a client screenshot", screenshot: "Screenshot",
    crm: "Illustrative interface: customer records and migration stages",
    operator: "Illustrative interface: operator workspace with customer information and requests",
    bonus: "Illustrative interface: employee requests and approval statuses",
  },
  notFound: {
    title: "This page does not exist.", text: "The link may be out of date. Everything is on the homepage and the projects page.",
    back: "Back to the homepage", metaTitle: "Page not found",
  },
};

const ru: Ui = {
  skip: "Перейти к содержимому", menu: "Меню", close: "Закрыть", mainNav: "Основная навигация", footerNav: "Навигация в подвале", sectionsNav: "Разделы страницы", langLabel: "Язык",
  nav: { projects: "Проекты", services: "Услуги", about: "Обо мне", contact: "Контакты" },
  index: { intro: "Вступление", work: "Работы", services: "Услуги", process: "Процесс", about: "Обо мне", contact: "Контакты" },
  telegramCta: "Написать в Telegram", discuss: "Обсудить проект", seeProjects: "Смотреть проекты", downloadCv: "Скачать резюме",
  allProjects: "Все проекты", readCase: "Читать кейс", seeExample: "Посмотреть пример",
  contribution: "Что я сделал", resultLabel: "Результат", technologies: "Технологии", tickerLabel: "Технологии, с которыми я работаю",
  hero: {
    proofLabel: "Недавний результат", proofValue: "Ключевые эндпоинты платформы для операторов: с 500–700 мс до 150–220 мс",
    locationLabel: "Локация", locationValue: "Казахстан, удалённые проекты",
  },
  sections: { work: "Избранные работы", more: "Другие проекты", services: "Что я делаю", process: "Как идёт проект", tools: "Инструменты", about: "Обо мне" },
  projectsPage: {
    title: "Проекты", intro: "Три кейса и четыре небольших проекта.", selected: "Кейсы", more: "Другие проекты",
    description: "Готовые проекты Алексея Атласова: рабочее место оператора, система согласования и личные кабинеты с CRM.",
  },
  case: {
    back: "Проекты", overview: "Обзор", role: "Моя роль и зона ответственности", work: "Основная работа", decisions: "Технические ограничения и решения",
    delivered: "Результат и реализованная функциональность", stack: "Стек", nav: "Кейсы", backWork: "Назад к проектам", next: "Далее", suffix: "кейс",
  },
  cta: {
    title: "Нужен клиентский портал, интеграция или внутренний инструмент?",
    text: "Напишите коротко, что должна делать система и кто ей будет пользоваться. Быстрее всего это сделать в Telegram.",
  },
  footer: { tagline: "Full stack разработчик: клиентские порталы, интеграции с CRM и внутренние инструменты.", navigation: "Навигация", contact: "Контакты" },
  visual: {
    illustrative: "Иллюстрация интерфейса · вымышленные данные, не скриншот проекта клиента", screenshot: "Скриншот",
    crm: "Иллюстрация интерфейса: записи клиентов и этапы миграции",
    operator: "Иллюстрация интерфейса: рабочее место оператора с данными клиента и заявками",
    bonus: "Иллюстрация интерфейса: заявки сотрудников и статусы согласования",
  },
  notFound: {
    title: "Такой страницы нет.", text: "Возможно, ссылка устарела. Всё нужное есть на главной странице и на странице проектов.",
    back: "На главную", metaTitle: "Страница не найдена",
  },
};

export const ui: L<Ui> = l(en, ru);
