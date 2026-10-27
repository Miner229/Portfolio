import { l } from "./i18n";

export const services = [
  {
    title: l("Customer portals and accounts", "Клиентские порталы и личные кабинеты"),
    text: l(
      "Self-service accounts where customers manage their access, subscriptions and settings.",
      "Личные кабинеты, где клиенты сами управляют доступом, подписками и настройками.",
    ),
    slug: "customer-accounts-crm",
  },
  {
    title: l("CRM and system integrations", "CRM и интеграции систем"),
    text: l(
      "Connecting a CRM with billing, payment, telephony, messaging and document systems, with retries and error handling built in.",
      "Связка CRM с биллингом, платежами, телефонией, мессенджерами и документооборотом: с повторами запросов и обработкой ошибок.",
    ),
    slug: "operator-workspace",
  },
  {
    title: l("Internal tools and approval workflows", "Внутренние инструменты и согласование"),
    text: l(
      "Role-based applications for requests, approvals and internal notes.",
      "Приложения с ролями для заявок, согласования и внутренних заметок.",
    ),
    slug: "bonus-approval-system",
  },
  {
    title: l("Operator workspaces and live results", "Рабочие места операторов и живые результаты"),
    text: l(
      "Interfaces that bring several channels or live data into one screen.",
      "Интерфейсы, которые собирают несколько каналов или данные в реальном времени на одном экране.",
    ),
    slug: "",
  },
];

export const process = [
  {
    title: l("API and database design", "Проектирование API и базы данных"),
    text: l("Design the API and the data structures before building features.", "Сначала проектирую API и структуры данных, потом делаю функциональность."),
  },
  {
    title: l("Backend and interface", "Бэкенд и интерфейс"),
    text: l(
      "Build the server side and the screens people use, with validation on both sides.",
      "Делаю серверную часть и экраны, с которыми работают люди, с валидацией на клиенте и сервере.",
    ),
  },
  {
    title: l("Testing", "Тестирование"),
    text: l(
      "Unit, integration and regression tests, plus load testing when needed.",
      "Модульные, интеграционные и регрессионные тесты, при необходимости нагрузочное тестирование.",
    ),
  },
  {
    title: l("Deployment", "Развёртывание"),
    text: l(
      "Release to your server or a VPS, with CI/CD and monitoring where the project needs it.",
      "Выкладываю на ваш сервер или VPS, при необходимости с CI/CD и мониторингом.",
    ),
  },
];
