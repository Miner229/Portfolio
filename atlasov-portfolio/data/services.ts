import { l } from "./i18n";

/** What a client can hire me for. `slug` is the project that shows it. */
export const services = [
  {
    title: l("Web applications", "Веб-приложения"),
    text: l(
      "Customer accounts, portals and internal tools, from the database to the screens people use.",
      "Личные кабинеты, порталы и внутренние инструменты: от базы данных до экранов, с которыми работают люди.",
    ),
    slug: "customer-accounts-crm",
  },
  {
    title: l("Business automation", "Автоматизация бизнеса"),
    text: l(
      "Requests, approvals and status tracking, with separate access for each role.",
      "Заявки, согласование и отслеживание статусов, с отдельным доступом для каждой роли.",
    ),
    slug: "bonus-approval-system",
  },
  {
    title: l("API integrations", "Интеграции по API"),
    text: l(
      "Connecting a CRM with billing, payment, telephony, messaging and document systems, with retries and error handling for when one of them fails.",
      "Связка CRM с биллингом, платежами, телефонией, мессенджерами и документооборотом, с повторами запросов и обработкой ошибок на случай сбоя.",
    ),
    slug: "operator-workspace",
  },
  {
    title: l("Backend and performance", "Бэкенд и производительность"),
    text: l(
      "APIs and data structures in ASP.NET Core, Python or Node.js, and PostgreSQL tuning for slow endpoints.",
      "API и структуры данных на ASP.NET Core, Python или Node.js, оптимизация PostgreSQL под медленными эндпоинтами.",
    ),
    slug: "operator-workspace",
  },
];

/** How a new project starts and runs. A real sequence, so it is numbered. */
export const steps = [
  {
    title: l("Send a short description", "Пришлите короткое описание"),
    text: l(
      "What the system should do, who will use it and what it needs to connect to. A few sentences are enough.",
      "Что должна делать система, кто будет ей пользоваться и с чем её нужно связать. Достаточно нескольких предложений.",
    ),
  },
  {
    title: l("Agree the plan", "Согласуем план"),
    text: l(
      "I reply with questions and a proposed plan. We agree scope, price and milestones in writing before I start.",
      "Я отвечаю вопросами и предлагаю план. Объём, цену и этапы фиксируем письменно до начала работы.",
    ),
  },
  {
    title: l("Build, test and release", "Разработка, тесты и запуск"),
    text: l(
      "Unit, integration and regression tests, with load testing when needed. Then release to your server or a VPS, with CI/CD and monitoring where the project needs it.",
      "Модульные, интеграционные и регрессионные тесты, при необходимости нагрузочные. Затем выкладка на ваш сервер или VPS, при необходимости с CI/CD и мониторингом.",
    ),
  },
];
