import { l, type L } from "./i18n";

export type Screenshot = { src: string; alt: L; width: number; height: number };

export type Project = {
  slug: string;
  name: L;
  kind: "team" | "freelance";
  badge: L;
  purpose: L;
  /** One line about what the finished system gives its users. */
  result: L;
  /** Short list for the home page. */
  highlights: L<string[]>;
  contribution: L<string[]>;
  stack: string[];
  visual: "crm" | "operator" | "bonus";
  /** Add a real screenshot here (file in /public) to replace the illustrative interface. */
  screenshot?: Screenshot;
  study: {
    overview: L<string[]>;
    role: L<string[]>;
    decisions: L<string[]>;
    delivered: L<string[]>;
  };
};

const team = l("Team project · Contributor", "Командный проект · Участник");

export const projects: Project[] = [
  {
    slug: "operator-workspace",
    name: l("Customer-Service Operator Workspace", "Единое рабочее место оператора клиентского сервиса"),
    kind: "team",
    badge: team,
    purpose: l(
      "One workspace where operators handle every communication channel and see the customer's details.",
      "Одно рабочее место, где оператор работает со всеми каналами связи и видит данные клиента.",
    ),
    result: l(
      "Key endpoints respond about 3× faster: 500–700 ms down to 150–220 ms.",
      "Ключевые эндпоинты отвечают примерно в 3 раза быстрее: с 500–700 мс до 150–220 мс.",
    ),
    visual: "operator",
    highlights: l(
      [
        "Built the backend APIs and the Vue.js interface for request forms, customer cards and process statuses.",
        "Connected the CRM to payment, telephony and messaging services, with retry and circuit-breaker policies for failures.",
        "Tuned PostgreSQL queries, indexes and partitioning behind the key endpoints.",
        "Validated input on both the client and the server.",
      ],
      [
        "Сделал бэкенд API и интерфейс на Vue.js: формы заявок, карточки клиентов и статусы процессов.",
        "Подключил CRM к платёжным, телефонным и мессенджер-сервисам, добавил политики retry и circuit breaker на случай сбоев.",
        "Оптимизировал запросы, индексы и партиционирование PostgreSQL под ключевыми эндпоинтами.",
        "Проверял входные данные и на клиенте, и на сервере.",
      ],
    ),
    contribution: l(
      [
        "Developed REST APIs using ASP.NET Core.",
        "Built Vue.js interfaces for request forms, customer cards and process statuses.",
        "Implemented validation on the client and server.",
        "Integrated CRM with payment, telephony and messaging services.",
        "Optimised PostgreSQL queries, indexes and partitioning.",
        "Reduced response times for key endpoints from 500–700 ms to 150–220 ms.",
        "Added retry and circuit-breaker policies for external integrations.",
        "Participated in code review.",
      ],
      [
        "Разработал REST API на ASP.NET Core.",
        "Сделал интерфейсы на Vue.js: формы заявок, карточки клиентов и статусы процессов.",
        "Реализовал валидацию на клиенте и на сервере.",
        "Интегрировал CRM с платёжными, телефонными и мессенджер-сервисами.",
        "Оптимизировал запросы, индексы и партиционирование PostgreSQL.",
        "Сократил время ответа ключевых эндпоинтов с 500–700 мс до 150–220 мс.",
        "Добавил политики retry и circuit breaker для внешних интеграций.",
        "Участвовал в code review.",
      ],
    ),
    stack: ["ASP.NET Core", "Vue.js", "PostgreSQL", "Polly"],
    study: {
      overview: l(
        ["A customer-service platform that brings communication channels and customer tools into one workspace for operators. I worked on it as part of a team."],
        ["Платформа клиентского сервиса, которая собирает каналы коммуникации и клиентские инструменты в одном рабочем пространстве оператора. Я работал над ней в составе команды."],
      ),
      role: l(
        [
          "I worked in a team on the backend and the operator interface.",
          "My part covered ASP.NET Core APIs, Vue.js screens, validation, CRM integrations, PostgreSQL performance work and code review.",
        ],
        [
          "Я работал в команде над бэкендом и интерфейсом оператора.",
          "В мою часть входили API на ASP.NET Core, экраны на Vue.js, валидация, интеграции CRM, оптимизация PostgreSQL и code review.",
        ],
      ),
      decisions: l(
        [
          "Validation runs on both the client and the server.",
          "Calls to payment, telephony and messaging services use retry and circuit-breaker policies.",
          "Slow endpoints were addressed through PostgreSQL query, index and partitioning changes.",
        ],
        [
          "Валидация выполняется и на клиенте, и на сервере.",
          "Вызовы платёжных, телефонных и мессенджер-сервисов защищены политиками retry и circuit breaker.",
          "Медленные эндпоинты ускоряли за счёт изменений в запросах, индексах и партиционировании PostgreSQL.",
        ],
      ),
      delivered: l(
        [
          "Response times for key endpoints fell from 500–700 ms to 150–220 ms. The figure applies to key endpoints, not to the whole platform.",
          "REST APIs and Vue.js interfaces for request forms, customer cards and process statuses.",
          "CRM integrated with payment, telephony and messaging services.",
          "Retry and circuit-breaker policies on external integrations.",
        ],
        [
          "Время ответа ключевых эндпоинтов сократилось с 500–700 мс до 150–220 мс. Цифра относится к ключевым эндпоинтам, а не ко всей платформе.",
          "REST API и интерфейсы на Vue.js для форм заявок, карточек клиентов и статусов процессов.",
          "CRM интегрирована с платёжными, телефонными и мессенджер-сервисами.",
          "Политики retry и circuit breaker для внешних интеграций.",
        ],
      ),
    },
  },
  {
    slug: "bonus-approval-system",
    name: l("Employee Bonus Approval System", "Система согласования бонусов сотрудников"),
    kind: "freelance",
    badge: l("Freelance · Built for a UK client", "Фриланс · Для клиента из Великобритании"),
    purpose: l(
      "An internal application for submitting employee requests and managing approval decisions.",
      "Внутреннее приложение для подачи заявок сотрудников и управления решениями по ним.",
    ),
    result: l(
      "Four roles with their own access, deployed for a UK client.",
      "Четыре роли с собственным доступом, развёрнуто для клиента из Великобритании.",
    ),
    visual: "bonus",
    highlights: l(
      [
        "Built login and role-based access for employee, manager, SEO and admin roles.",
        "Developed approval and rejection workflows. Decisions are visible to the employee.",
        "Designed the backend logic and PostgreSQL data structures, and added internal notes.",
        "Deployed the application to a Kazakhstan-based VPS.",
      ],
      [
        "Реализовал вход и ролевой доступ для ролей: сотрудник, руководитель, SEO и администратор.",
        "Разработал процессы одобрения и отклонения заявок. Решения видны сотруднику.",
        "Спроектировал бэкенд-логику и структуры данных PostgreSQL, добавил внутренние заметки.",
        "Развернул приложение на VPS в Казахстане.",
      ],
    ),
    contribution: l(
      [
        "Built JWT authentication and role-based access.",
        "Implemented separate employee, manager, SEO and admin roles.",
        "Developed approval and rejection workflows.",
        "Made management decisions visible to the relevant employee.",
        "Designed backend logic and PostgreSQL data structures.",
        "Added internal notes.",
        "Deployed the application to a Kazakhstan-based VPS for a UK client.",
      ],
      [
        "Реализовал JWT-аутентификацию и ролевой доступ.",
        "Реализовал отдельные роли: сотрудник, руководитель, SEO и администратор.",
        "Разработал процессы одобрения и отклонения заявок.",
        "Сделал решения руководства видимыми для соответствующего сотрудника.",
        "Спроектировал бэкенд-логику и структуры данных PostgreSQL.",
        "Добавил внутренние заметки.",
        "Развернул приложение на VPS в Казахстане для клиента из Великобритании.",
      ],
    ),
    stack: ["Python", "React", "Node.js", "TypeScript", "PostgreSQL"],
    study: {
      overview: l(
        ["An internal application where employees submit requests and managers approve or reject them. I built it for a UK client as part of my freelance work."],
        ["Внутреннее приложение, в котором сотрудники подают заявки, а руководители их одобряют или отклоняют. Я сделал его для клиента из Великобритании в рамках фриланс-работы."],
      ),
      role: l(
        ["This was a freelance build. My scope covered backend logic, PostgreSQL data structures, authentication, roles, the approval workflow and deployment."],
        ["Это была фриланс-разработка. В мою зону входили бэкенд-логика, структуры данных PostgreSQL, аутентификация, роли, процесс согласования и развёртывание."],
      ),
      decisions: l(
        [
          "Access is split across four roles: employee, manager, SEO and admin, using JWT authentication and role-based access.",
          "Management decisions are shown to the employee who made the request.",
          "The application runs on a Kazakhstan-based VPS.",
        ],
        [
          "Доступ разделён между четырьмя ролями: сотрудник, руководитель, SEO и администратор. Используются JWT-аутентификация и ролевой доступ.",
          "Решения руководства показываются сотруднику, который подал заявку.",
          "Приложение работает на VPS в Казахстане.",
        ],
      ),
      delivered: l(
        [
          "Separate employee, manager, SEO and admin roles.",
          "Approval and rejection flows, with decisions visible to the employee.",
          "Internal notes.",
          "A deployed application on a VPS for the client.",
          "No usage or performance figures are published for this project.",
        ],
        [
          "Отдельные роли: сотрудник, руководитель, SEO и администратор.",
          "Процессы одобрения и отклонения с видимостью решений для сотрудника.",
          "Внутренние заметки.",
          "Развёрнутое на VPS приложение для клиента.",
          "Данные об использовании и производительности по этому проекту не публикуются.",
        ],
      ),
    },
  },
  {
    slug: "customer-accounts-crm",
    name: l("Customer Accounts and CRM for a Subscription Service", "Личные кабинеты и CRM для сервиса по подписке"),
    kind: "team",
    badge: team,
    purpose: l(
      "Self-service accounts where customers manage access, subscriptions and settings, backed by a CRM.",
      "Личные кабинеты, где клиенты управляют доступом, подписками и настройками, с CRM за ними.",
    ),
    result: l(
      "Customers manage their service, subscriptions and settings in their own account.",
      "Клиенты управляют услугой, подписками и настройками в своём личном кабинете.",
    ),
    visual: "crm",
    highlights: l(
      [
        "Contributed to customer accounts for service access, subscriptions and settings.",
        "Extended CRM business rules, plugins and integrations with internal customer systems.",
        "Supported load, integration and regression testing.",
        "Also took part in moving the CRM to Dynamics 365, with a rollback script for every stage.",
      ],
      [
        "Участвовал в разработке личных кабинетов: доступ к услугам, подписки и настройки.",
        "Расширял бизнес-правила, плагины и интеграции CRM с внутренними клиентскими системами.",
        "Поддерживал нагрузочное, интеграционное и регрессионное тестирование.",
        "Также участвовал в переносе CRM на Dynamics 365, с откатом для каждого этапа.",
      ],
    ),
    contribution: l(
      [
        "Contributed to customer accounts for service access, subscriptions and settings.",
        "Extended CRM entities, business rules and plugins.",
        "Extended CRM business logic and integrations with internal customer systems.",
        "Supported load, integration and regression testing.",
        "Contributed to the CRM migration to Dynamics 365: prepared the new environment, aligned database content and supported parallel testing.",
        "Wrote forward and rollback SQL scripts for partial migrations and incremental transfers.",
      ],
      [
        "Участвовал в разработке личных кабинетов: доступ к услугам, подписки и настройки.",
        "Расширял сущности, бизнес-правила и плагины CRM.",
        "Расширял бизнес-логику CRM и интеграции с внутренними клиентскими системами.",
        "Поддерживал нагрузочное, интеграционное и регрессионное тестирование.",
        "Участвовал в переносе CRM на Dynamics 365: подготовил новое окружение, сверил содержимое базы данных и поддержал параллельное тестирование.",
        "Написал SQL-скрипты миграции и отката для частичных миграций и инкрементальных переносов.",
      ],
    ),
    stack: ["C#/.NET", "Dynamics 365", "Vue.js"],
    study: {
      overview: l(
        ["A CRM and customer account system for a subscription service. Customers use the accounts to manage their access to the service, their subscriptions and their settings, and the CRM sits behind them."],
        ["CRM и система личных кабинетов для сервиса по подписке. В кабинетах клиенты управляют доступом к услуге, подписками и настройками, а за ними работает CRM."],
      ),
      role: l(
        [
          "I was one contributor in a team. The work below is my part of the project, not the whole programme.",
          "My part covered customer account features, CRM business logic and integrations, testing support and the move to Dynamics 365.",
        ],
        [
          "Я был одним из участников команды. Ниже описана моя часть работы, а не весь проект целиком.",
          "В мою часть входили функциональность личных кабинетов, бизнес-логика и интеграции CRM, поддержка тестирования и перенос на Dynamics 365.",
        ],
      ),
      decisions: l(
        [
          "Changes to the live system were made in stages, each with a forward and a rollback script, so a step could be reversed.",
          "Parallel testing was supported before cutover.",
          "Load, integration and regression testing was carried out around the changes.",
        ],
        [
          "Изменения в работающей системе вносились этапами, каждый со скриптом вперёд и скриптом отката, чтобы шаг можно было отменить.",
          "Перед переключением поддерживалось параллельное тестирование.",
          "Вокруг изменений проводилось нагрузочное, интеграционное и регрессионное тестирование.",
        ],
      ),
      delivered: l(
        [
          "Customer accounts for service access, subscriptions and settings.",
          "Extended CRM entities, business rules and plugins, with integrations to internal customer systems.",
          "The CRM running on Dynamics 365, moved over in stages with rollback scripts.",
          "No performance figures or data volumes are published for this project.",
        ],
        [
          "Личные кабинеты: доступ к услугам, подписки и настройки.",
          "Расширенные сущности, бизнес-правила и плагины CRM, а также интеграции с внутренними клиентскими системами.",
          "CRM работает на Dynamics 365: перенос выполнен этапами со скриптами отката.",
          "Показатели производительности и объёмы данных по этому проекту не публикуются.",
        ],
      ),
    },
  },
];

export const additionalProjects = [
  {
    name: l("Live Tournament Scoring", "Живой подсчёт очков на турнирах"),
    note: l("Freelance", "Фриланс"),
    description: l(
      "Participant records and referee score entry, with live results showing the current highest score.",
      "Учёт участников и ввод оценок судьями; живые результаты показывают текущий лучший балл.",
    ),
    stack: ["Python", "JavaScript"],
  },
  {
    name: l("Amateur Figure Skating Association Portal", "Портал ассоциации любительского фигурного катания"),
    note: l("Team contribution", "Участие в команде"),
    description: l(
      "Contributed to a shared portal for athletes and organisations, supporting competition processes and access to amateur figure skating.",
      "Участвовал в разработке общего портала для спортсменов и организаций: поддержка соревновательных процессов и доступ к любительскому фигурному катанию.",
    ),
    stack: [] as string[],
  },
  {
    name: l("Company Landing Page", "Лендинг компании"),
    note: l("", ""),
    description: l(
      "Developed a responsive landing page presenting a company's services and advantages.",
      "Разработал адаптивный лендинг, в котором представлены услуги и преимущества компании.",
    ),
    stack: [] as string[],
  },
  {
    name: l("AI Telegram Bot", "AI Telegram-бот"),
    note: l("", ""),
    description: l(
      "Built a Llama-based Telegram bot for school-related use.",
      "Создал Telegram-бота на базе языковой модели Llama для школьных задач.",
    ),
    stack: ["Python", "Llama"],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
