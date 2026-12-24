import { l, type L } from "./i18n";

export type Ui = {
  skip: string; menu: string; close: string; mainNav: string; footerNav: string; langLabel: string;
  nav: { projects: string; services: string; process: string; about: string; contact: string };
  emailMe: string; emailShort: string; emailTiny: string; seeWork: string; telegramCta: string; downloadCv: string;
  copy: string; copied: string; copyFailed: string;
  allProjects: string; readCase: string; example: string; technologies: string;
  facts: { availability: string; availabilityValue: string; location: string; languages: string; languagesValue: string; overlap: string; overlapValue: string };
  chart: { title: string; before: string; after: string; unit: string; note: string };
  sections: { work: string; also: string; services: string; process: string; tools: string; about: string };
  projectsPage: { title: string; intro: string; cases: string; more: string; smaller: string; description: string };
  case: { back: string; context: string; work: string; approach: string; outcome: string; stack: string; nav: string; backWork: string; next: string; suffix: string; ctaTitle: string };
  diagram: { own: string; external: string };
  cta: { title: string; text: string };
  footer: { tagline: string; navigation: string; contact: string };
  screenshot: string;
  notFound: { title: string; text: string; back: string; metaTitle: string };
};

const en: Ui = {
  skip: "Skip to content", menu: "Menu", close: "Close", mainNav: "Main", footerNav: "Footer", langLabel: "Language",
  nav: { projects: "Projects", services: "Services", process: "How I work", about: "About", contact: "Contact" },
  emailMe: "Email me", emailShort: "Email me", emailTiny: "Email", seeWork: "See the work", telegramCta: "Message on Telegram", downloadCv: "Download CV",
  copy: "Copy address", copied: "Address copied", copyFailed: "Select the address to copy it",
  allProjects: "All projects", readCase: "Read the case study", example: "Example", technologies: "Technologies",
  facts: {
    availability: "Availability", availabilityValue: "40 hours a week, can start now",
    location: "Based in", languages: "Languages", languagesValue: "English and Russian",
    overlap: "Time difference", overlapValue: "4–5 hours ahead of London, 9–10 ahead of New York",
  },
  chart: {
    title: "Response time of key endpoints", before: "Before", after: "After", unit: "ms",
    note: "An operator platform, built by a team. I tuned the PostgreSQL queries, indexes and partitioning behind these endpoints.",
  },
  sections: { work: "Selected work", also: "Also built", services: "What I can take on", process: "How we would work", tools: "Tools I use", about: "About" },
  projectsPage: {
    title: "Projects", intro: "Three case studies and some smaller projects.", cases: "Case studies", more: "More projects",
    smaller: "Also: a responsive landing page for a company, and a Telegram bot built on a Llama model in Python.",
    description: "Projects by Timur Kuzhelev: an operator workspace with CRM integrations, an approval system for a UK client and customer accounts on Dynamics 365.",
  },
  case: {
    back: "All projects", context: "Context and my role", work: "What I did", approach: "How the changes were made", outcome: "Result", stack: "Stack",
    nav: "Case studies", backWork: "Back to projects", next: "Next", suffix: "case study", ctaTitle: "Need something like this?",
  },
  diagram: { own: "I built or worked on", external: "Systems it connects to" },
  cta: {
    title: "Have something to build or fix?",
    text: "Email me what the system should do and who will use it. Telegram works too.",
  },
  footer: { tagline: "Web applications, business automation, API integrations and backend development.", navigation: "Navigation", contact: "Contact" },
  screenshot: "Screenshot",
  notFound: {
    title: "This page does not exist.", text: "The link may be out of date. Everything is on the homepage and the projects page.",
    back: "Back to the homepage", metaTitle: "Page not found",
  },
};

const ru: Ui = {
  skip: "Перейти к содержимому", menu: "Меню", close: "Закрыть", mainNav: "Основная навигация", footerNav: "Навигация в подвале", langLabel: "Язык",
  nav: { projects: "Проекты", services: "Услуги", process: "Как работаю", about: "Обо мне", contact: "Контакты" },
  emailMe: "Написать на почту", emailShort: "Написать", emailTiny: "Почта", seeWork: "Смотреть работы", telegramCta: "Написать в Telegram", downloadCv: "Скачать резюме",
  copy: "Скопировать адрес", copied: "Адрес скопирован", copyFailed: "Выделите адрес, чтобы скопировать",
  allProjects: "Все проекты", readCase: "Читать кейс", example: "Пример", technologies: "Технологии",
  facts: {
    availability: "Занятость", availabilityValue: "40 часов в неделю, готов начать сейчас",
    location: "Локация", languages: "Языки", languagesValue: "Русский и английский",
    overlap: "Разница во времени", overlapValue: "На 4–5 часов впереди Лондона и на 9–10 впереди Нью-Йорка",
  },
  chart: {
    title: "Время ответа ключевых эндпоинтов", before: "Было", after: "Стало", unit: "мс",
    note: "Платформа для операторов, командный проект. Я оптимизировал запросы, индексы и партиционирование PostgreSQL под этими эндпоинтами.",
  },
  sections: { work: "Избранные работы", also: "Ещё проекты", services: "За что берусь", process: "Как будем работать", tools: "Инструменты", about: "Обо мне" },
  projectsPage: {
    title: "Проекты", intro: "Три кейса и несколько небольших проектов.", cases: "Кейсы", more: "Другие проекты",
    smaller: "Также: адаптивный лендинг для компании и Telegram-бот на модели Llama (Python).",
    description: "Проекты Тимура Кужелева: рабочее место оператора с интеграциями CRM, система согласования для клиента из Великобритании и личные кабинеты на Dynamics 365.",
  },
  case: {
    back: "Все проекты", context: "Контекст и моя роль", work: "Что я сделал", approach: "Как вносились изменения", outcome: "Результат", stack: "Стек",
    nav: "Кейсы", backWork: "Назад к проектам", next: "Далее", suffix: "кейс", ctaTitle: "Нужна похожая система?",
  },
  diagram: { own: "Делал или дорабатывал я", external: "С чем система связана" },
  cta: {
    title: "Есть что построить или починить?",
    text: "Напишите на почту, что должна делать система и кто будет ей пользоваться. Можно и в Telegram.",
  },
  footer: { tagline: "Веб-приложения, автоматизация бизнеса, интеграции по API и бэкенд-разработка.", navigation: "Навигация", contact: "Контакты" },
  screenshot: "Скриншот",
  notFound: {
    title: "Такой страницы нет.", text: "Возможно, ссылка устарела. Всё нужное есть на главной странице и на странице проектов.",
    back: "На главную", metaTitle: "Страница не найдена",
  },
};

export const ui: L<Ui> = l(en, ru);
